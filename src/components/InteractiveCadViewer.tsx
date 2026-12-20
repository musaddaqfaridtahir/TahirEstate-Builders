"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Download,
  X,
  Crosshair,
  Hand,
} from "lucide-react";

const CAD_IMG_RATIO = 3000 / 5115; // width / height of cropped union-town-cad-hq.webp
const MIN_SCALE = 0.85;
const MAX_SCALE = 7.0;

export interface BlockFocusPreset {
  id: string;
  label: string;
  /** Normalized focal point (0..1) on the cropped CAD sheet */
  fx: number;
  fy: number;
  /** Target zoom multiplier (1.0 = container width) */
  scale: number;
}

export const CAD_BLOCK_PRESETS: Record<string, BlockFocusPreset> = {
  "full-colony": {
    id: "full-colony",
    label: "Full Colony",
    fx: 0.51,
    fy: 0.56,
    scale: 1.0,
  },
  "block-a": {
    id: "block-a",
    label: "Block A",
    fx: 0.19,
    fy: 0.77,
    scale: 3.6,
  },
  "block-b": {
    id: "block-b",
    label: "Block B",
    fx: 0.49,
    fy: 0.68,
    scale: 3.8,
  },
  "block-c": {
    id: "block-c",
    label: "Block C",
    fx: 0.34,
    fy: 0.58,
    scale: 3.6,
  },
  "block-d": {
    id: "block-d",
    label: "Block D",
    fx: 0.76,
    fy: 0.41,
    scale: 3.6,
  },
  "block-e": {
    id: "block-e",
    label: "Block E",
    fx: 0.52,
    fy: 0.35,
    scale: 3.5,
  },
  "block-f": {
    id: "block-f",
    label: "Block F",
    fx: 0.43,
    fy: 0.5,
    scale: 3.8,
  },
  overseas: {
    id: "overseas",
    label: "Overseas",
    fx: 0.74,
    fy: 0.83,
    scale: 3.6,
  },
  "union-downtown": {
    id: "union-downtown",
    label: "Downtown",
    fx: 0.67,
    fy: 0.36,
    scale: 3.2,
  },
};

export const FOCUS_PILL_ORDER = [
  "full-colony",
  "block-a",
  "block-b",
  "block-c",
  "block-d",
  "block-e",
  "block-f",
  "overseas",
  "union-downtown",
] as const;

interface CadViewportProps {
  focusKey: string;
  onSelectFocus: (key: string) => void;
  isModal?: boolean;
  onOpenModal?: () => void;
  onCloseModal?: () => void;
}

function CadViewport({
  focusKey,
  onSelectFocus,
  isModal = false,
  onOpenModal,
  onCloseModal,
}: CadViewportProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [size, setSize] = useState<{ w: number; h: number }>({ w: 720, h: 560 });
  const [scale, setScale] = useState<number>(1.0);
  const [tx, setTx] = useState<number>(0);
  const [ty, setTy] = useState<number>(0);
  const [animate, setAnimate] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [wheelZoomEnabled, setWheelZoomEnabled] = useState<boolean>(false);

  const dragRef = useRef<{
    startX: number;
    startY: number;
    startTx: number;
    startTy: number;
  }>({ startX: 0, startY: 0, startTx: 0, startTy: 0 });

  const pinchRef = useRef<{
    active: boolean;
    startDist: number;
    startScale: number;
    startTx: number;
    startTy: number;
    midX: number;
    midY: number;
  }>({
    active: false,
    startDist: 0,
    startScale: 1,
    startTx: 0,
    startTy: 0,
    midX: 0,
    midY: 0,
  });

  // Track exact container dimensions
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const updateSize = () => {
      const rect = el.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        setSize({ w: rect.width, h: rect.height });
      }
    };
    updateSize();
    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateSize);
      ro.observe(el);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  const baseW = size.w;
  const baseH = size.w / CAD_IMG_RATIO;

  const clampTransform = useCallback(
    (nextTx: number, nextTy: number, nextScale: number) => {
      const scaledW = baseW * nextScale;
      const scaledH = baseH * nextScale;

      let clampedX: number;
      if (scaledW <= size.w) {
        clampedX = (size.w - scaledW) / 2;
      } else {
        clampedX = Math.max(size.w - scaledW, Math.min(0, nextTx));
      }

      let clampedY: number;
      if (scaledH <= size.h) {
        clampedY = (size.h - scaledH) / 2;
      } else {
        clampedY = Math.max(size.h - scaledH, Math.min(0, nextTy));
      }

      return { x: clampedX, y: clampedY };
    },
    [baseW, baseH, size.w, size.h]
  );

  // Smoothly fly camera to the requested block preset (or initial Full Colony framing)
  const flyToPreset = useCallback(
    (key: string, shouldAnimate: boolean) => {
      const preset = CAD_BLOCK_PRESETS[key] ?? CAD_BLOCK_PRESETS["full-colony"];
      // On narrow mobile screens, scale slightly higher for block detail, slightly calmer for full-colony
      const isNarrow = size.w < 500;
      const targetScale =
        key === "full-colony"
          ? isNarrow
            ? 1.05
            : 1.0
          : isNarrow
            ? Math.min(MAX_SCALE, preset.scale * 1.15)
            : preset.scale;

      const desiredTx = size.w / 2 - preset.fx * baseW * targetScale;
      const desiredTy = size.h / 2 - preset.fy * baseH * targetScale;
      const clamped = clampTransform(desiredTx, desiredTy, targetScale);

      setAnimate(shouldAnimate);
      setScale(targetScale);
      setTx(clamped.x);
      setTy(clamped.y);
    },
    [baseW, baseH, size.w, size.h, clampTransform]
  );

  // Sync camera whenever focusKey or container size changes
  const initializedRef = useRef(false);
  useEffect(() => {
    if (size.w <= 0) return;
    flyToPreset(focusKey, initializedRef.current);
    initializedRef.current = true;
  }, [focusKey, size.w, size.h, flyToPreset]);

  const zoomAtPoint = useCallback(
    (nextScaleRaw: number, cx: number, cy: number, smooth = true) => {
      const nextScale = Math.max(
        MIN_SCALE,
        Math.min(MAX_SCALE, Number(nextScaleRaw.toFixed(2)))
      );
      const ratio = nextScale / scale;
      const nextTx = cx - (cx - tx) * ratio;
      const nextTy = cy - (cy - ty) * ratio;
      const clamped = clampTransform(nextTx, nextTy, nextScale);
      setAnimate(smooth);
      setScale(nextScale);
      setTx(clamped.x);
      setTy(clamped.y);
    },
    [scale, tx, ty, clampTransform]
  );

  const handleZoomIn = () => zoomAtPoint(scale * 1.38, size.w / 2, size.h / 2, true);
  const handleZoomOut = () => zoomAtPoint(scale / 1.38, size.w / 2, size.h / 2, true);
  const handleReset = () => {
    onSelectFocus("full-colony");
    flyToPreset("full-colony", true);
  };

  // Mouse drag-to-pan (desktop)
  const handleMouseDown = (e: React.MouseEvent<HTMLDivElement>) => {
    if (e.button !== 0) return;
    e.preventDefault();
    setAnimate(false);
    setIsDragging(true);
    dragRef.current = {
      startX: e.clientX,
      startY: e.clientY,
      startTx: tx,
      startTy: ty,
    };
  };

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!isDragging) return;
    const dx = e.clientX - dragRef.current.startX;
    const dy = e.clientY - dragRef.current.startY;
    const clamped = clampTransform(
      dragRef.current.startTx + dx,
      dragRef.current.startTy + dy,
      scale
    );
    setTx(clamped.x);
    setTy(clamped.y);
  };

  const handleMouseUp = () => setIsDragging(false);

  // Wheel zoom: active with Ctrl/Cmd key OR when user toggles wheel zoom (never hijacks normal page scroll!)
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!e.ctrlKey && !e.metaKey && !wheelZoomEnabled && !isModal) return;
    e.preventDefault();
    const rect = containerRef.current?.getBoundingClientRect();
    if (!rect) return;
    const cx = e.clientX - rect.left;
    const cy = e.clientY - rect.top;
    const factor = e.deltaY < 0 ? 1.18 : 1 / 1.18;
    zoomAtPoint(scale * factor, cx, cy, false);
  };

  // Native 2-finger pinch-zoom + 1-finger drag on mobile touch screens
  const handleTouchStart = (e: React.TouchEvent<HTMLDivElement>) => {
    setAnimate(false);
    if (e.touches.length === 2) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      const rect = containerRef.current?.getBoundingClientRect();
      pinchRef.current = {
        active: true,
        startDist: dist,
        startScale: scale,
        startTx: tx,
        startTy: ty,
        midX: (t1.clientX + t2.clientX) / 2 - (rect?.left ?? 0),
        midY: (t1.clientY + t2.clientY) / 2 - (rect?.top ?? 0),
      };
      setIsDragging(false);
    } else if (e.touches.length === 1) {
      pinchRef.current.active = false;
      setIsDragging(true);
      dragRef.current = {
        startX: e.touches[0].clientX,
        startY: e.touches[0].clientY,
        startTx: tx,
        startTy: ty,
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent<HTMLDivElement>) => {
    if (e.touches.length === 2 && pinchRef.current.active) {
      const t1 = e.touches[0];
      const t2 = e.touches[1];
      const dist = Math.hypot(t2.clientX - t1.clientX, t2.clientY - t1.clientY);
      if (pinchRef.current.startDist <= 0) return;
      const nextScale = Math.max(
        MIN_SCALE,
        Math.min(
          MAX_SCALE,
          Number(((dist / pinchRef.current.startDist) * pinchRef.current.startScale).toFixed(2))
        )
      );
      const ratio = nextScale / pinchRef.current.startScale;
      const nextTx =
        pinchRef.current.midX -
        (pinchRef.current.midX - pinchRef.current.startTx) * ratio;
      const nextTy =
        pinchRef.current.midY -
        (pinchRef.current.midY - pinchRef.current.startTy) * ratio;
      const clamped = clampTransform(nextTx, nextTy, nextScale);
      setScale(nextScale);
      setTx(clamped.x);
      setTy(clamped.y);
    } else if (e.touches.length === 1 && isDragging) {
      const dx = e.touches[0].clientX - dragRef.current.startX;
      const dy = e.touches[0].clientY - dragRef.current.startY;
      const clamped = clampTransform(
        dragRef.current.startTx + dx,
        dragRef.current.startTy + dy,
        scale
      );
      setTx(clamped.x);
      setTy(clamped.y);
    }
  };

  const handleTouchEnd = () => {
    pinchRef.current.active = false;
    setIsDragging(false);
  };

  const activePreset = CAD_BLOCK_PRESETS[focusKey];
  const showReticle = focusKey !== "full-colony" && Boolean(activePreset);

  return (
    <div
      className={`bg-[#0B0D10] overflow-hidden flex flex-col ${
        isModal
          ? "h-full rounded-2xl border border-gold-500/35"
          : "rounded-3xl border border-gold-500/35 shadow-luxury-dark"
      }`}
    >
      {/* Interactive Quick-Jump Sector Focus Pills */}
      <div className="px-3.5 sm:px-5 py-3 bg-[#0B0D10] border-b border-gold-500/20 flex items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          {FOCUS_PILL_ORDER.map((key) => {
            const preset = CAD_BLOCK_PRESETS[key];
            const isActive = focusKey === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => onSelectFocus(key)}
                className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] font-extrabold transition-all border ${
                  isActive
                    ? "bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0B0D10] border-gold-400 shadow-sm"
                    : "bg-[#111419] text-slate-300 border-white/10 hover:border-gold-500/50 hover:text-white"
                }`}
              >
                {preset.label}
              </button>
            );
          })}
        </div>

        {isModal && onCloseModal && (
          <button
            type="button"
            onClick={onCloseModal}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white shrink-0"
            aria-label="Close full-screen CAD master plan"
          >
            <X className="w-5 h-5" />
          </button>
        )}
      </div>

      {/* Deep-Zoom Bounded CAD Canvas (ZERO Nested Scrollbars, Strictly overflow-hidden!) */}
      <div
        ref={containerRef}
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUp}
        onMouseLeave={handleMouseUp}
        onWheel={handleWheel}
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
        className={`relative w-full overflow-hidden bg-white select-none touch-none ${
          isModal ? "flex-1 min-h-[360px]" : "h-[430px] sm:h-[560px]"
        } ${isDragging ? "cursor-grabbing" : "cursor-grab"}`}
      >
        {/* GPU-Accelerated Transformed CAD Sheet */}
        <div
          style={{
            width: `${baseW}px`,
            height: `${baseH}px`,
            transform: `translate3d(${tx}px, ${ty}px, 0) scale(${scale})`,
            transformOrigin: "0 0",
            transition: animate
              ? "transform 480ms cubic-bezier(0.22, 1, 0.36, 1)"
              : "none",
            willChange: "transform",
          }}
          className="relative"
        >
          <img
            src="/images/union-town-cad-hq.webp"
            alt="Union Town Lahore Official LDA-Approved CAD Master Plan with individual plot numbers, streets, Blocks A through F, Overseas Block, Pine Avenue, and Abdul Sattar Edhi Road"
            width={3000}
            height={5115}
            draggable={false}
            decoding="async"
            className="w-full h-full block cad-crisp-img pointer-events-none"
          />

          {/* Subtle Focused Block Reticle Indicator */}
          {showReticle && activePreset && (
            <div
              style={{
                left: `${activePreset.fx * 100}%`,
                top: `${activePreset.fy * 100}%`,
              }}
              className="absolute -translate-x-1/2 -translate-y-1/2 pointer-events-none"
            >
              <span className="block w-14 h-14 rounded-full border-2 border-[#D4AF37] bg-[#D4AF37]/10 shadow-[0_0_24px_rgba(212,175,55,0.65)] animate-pulse-slow" />
            </div>
          )}
        </div>

        {/* Floating Luxury Dark-Glass Map Toolbar */}
        <div
          onMouseDown={(e) => e.stopPropagation()}
          onTouchStart={(e) => e.stopPropagation()}
          className="absolute bottom-3.5 right-3.5 z-20 flex flex-wrap items-center gap-1.5 px-2.5 py-2 rounded-2xl bg-[#0B0D10]/92 backdrop-blur-md border border-gold-500/40 shadow-luxury-dark"
        >
          <button
            type="button"
            onClick={handleZoomOut}
            disabled={scale <= MIN_SCALE}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white transition-colors"
            aria-label="Zoom out CAD Master Plan"
          >
            <ZoomOut className="w-4 h-4" />
          </button>

          <span className="text-xs font-mono font-bold text-gold-300 px-1.5 tabular-nums min-w-[48px] text-center">
            {Math.round(scale * 100)}%
          </span>

          <button
            type="button"
            onClick={handleZoomIn}
            disabled={scale >= MAX_SCALE}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white transition-colors"
            aria-label="Zoom in CAD Master Plan"
          >
            <ZoomIn className="w-4 h-4" />
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-colors"
            aria-label="Reset CAD Master Plan view to full colony"
            title="Reset View (100%)"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          {!isModal && (
            <button
              type="button"
              onClick={() => setWheelZoomEnabled((v) => !v)}
              className={`hidden sm:inline-flex items-center gap-1 px-2.5 py-2 rounded-xl text-[11px] font-bold border transition-colors ${
                wheelZoomEnabled
                  ? "bg-gold-500/20 border-gold-400 text-gold-300"
                  : "bg-white/5 border-white/10 text-slate-300 hover:text-white"
              }`}
              title="Toggle scroll wheel zoom (or hold Ctrl + Scroll)"
            >
              <Crosshair className="w-3.5 h-3.5" />
              <span>Wheel {wheelZoomEnabled ? "On" : "Off"}</span>
            </button>
          )}

          {!isModal && onOpenModal && (
            <button
              type="button"
              onClick={onOpenModal}
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:brightness-110 text-[#0B0D10] text-xs font-extrabold transition-all"
              aria-label="Open CAD Master Plan in Full Screen"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full Screen</span>
            </button>
          )}

          <a
            href="/docs/union-town-master-plan.pdf"
            download="Union-Town-Lahore-Official-Master-Plan.pdf"
            className="inline-flex items-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-gold-200 text-xs font-bold border border-gold-500/30 transition-colors"
            aria-label="Download Full Official CAD Master Plan PDF"
          >
            <Download className="w-3.5 h-3.5 text-gold-400" />
            <span className="hidden md:inline">PDF</span>
          </a>
        </div>

        {/* Active Focus Badge (Top-Left of Viewport) */}
        <div className="absolute top-3 left-3 z-20 pointer-events-none inline-flex items-center gap-2 px-3 py-1.5 rounded-xl bg-[#0B0D10]/88 backdrop-blur-md border border-gold-500/35 shadow-md">
          <span className="w-2 h-2 rounded-full bg-emerald-400" />
          <span className="text-[11px] font-bold text-white">
            {activePreset?.label ?? "Full Colony"}
          </span>
          <span className="text-[10px] font-semibold text-gold-300 hidden sm:inline">
            • Official CAD (Plot Numbers Visible)
          </span>
        </div>
      </div>

      {/* Clean Micro-Hint Footer Bar */}
      <div className="px-4 sm:px-5 py-2.5 bg-[#0B0D10] border-t border-white/10 flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-300">
        <span className="inline-flex items-center gap-1.5">
          <Hand className="w-3.5 h-3.5 text-gold-400 shrink-0" />
          <span>
            How to use: Pinch or use +/- to zoom into exact plot numbers (up to 700%) • Tap any Block to focus
          </span>
        </span>
        <span className="text-gold-300 font-semibold hidden sm:inline">
          Official UT MP + ADP Layout
        </span>
      </div>
    </div>
  );
}

interface InteractiveCadViewerProps {
  focusKey: string;
  onSelectFocus: (key: string) => void;
}

export default function InteractiveCadViewer({
  focusKey,
  onSelectFocus,
}: InteractiveCadViewerProps) {
  const [modalOpen, setModalOpen] = useState(false);

  return (
    <>
      <CadViewport
        focusKey={focusKey}
        onSelectFocus={onSelectFocus}
        isModal={false}
        onOpenModal={() => setModalOpen(true)}
      />

      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-[#0B0D10]/95 backdrop-blur-md p-2.5 sm:p-5 flex flex-col"
          onClick={() => setModalOpen(false)}
        >
          <div
            className="max-w-7xl w-full mx-auto flex-1 min-h-0"
            onClick={(e) => e.stopPropagation()}
          >
            <CadViewport
              focusKey={focusKey}
              onSelectFocus={onSelectFocus}
              isModal={true}
              onCloseModal={() => setModalOpen(false)}
            />
          </div>
        </div>
      )}
    </>
  );
}
