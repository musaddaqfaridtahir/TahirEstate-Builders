"use client";

import React, { useState, useRef } from "react";
import {
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  X,
  MessageCircle,
  Move,
  Layers,
} from "lucide-react";
import {
  BlockStatus,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/unionTownData";

export type MapLayerFilter = "all" | "residential" | "commercial" | "landmarks";

interface InteractiveColonyMapProps {
  blocks: BlockStatus[];
  activeBlockId: string;
  onSelectBlock: (id: string) => void;
}

interface ZonePolygon {
  id: string;
  label: string;
  sublabel: string;
  type: "residential" | "commercial";
  points: string;
  labelX: number;
  labelY: number;
}

const ZONE_POLYGONS: ZonePolygon[] = [
  {
    id: "block-a",
    label: "BLOCK A",
    sublabel: "Customer Support",
    type: "residential",
    points: "88,430 278,452 268,572 80,554",
    labelX: 178,
    labelY: 498,
  },
  {
    id: "block-b",
    label: "BLOCK B",
    sublabel: "Site Office & HQ",
    type: "residential",
    points: "438,372 560,418 486,554 366,506",
    labelX: 462,
    labelY: 460,
  },
  {
    id: "block-c",
    label: "BLOCK C",
    sublabel: "2.66M Commercial",
    type: "residential",
    points: "128,318 334,344 316,422 114,394",
    labelX: 222,
    labelY: 368,
  },
  {
    id: "block-f",
    label: "BLOCK F",
    sublabel: "Central Residential",
    type: "residential",
    points: "228,220 424,256 382,334 196,304",
    labelX: 308,
    labelY: 276,
  },
  {
    id: "block-e",
    label: "BLOCK E",
    sublabel: "Community Park",
    type: "residential",
    points: "300,104 548,158 492,248 262,204",
    labelX: 400,
    labelY: 176,
  },
  {
    id: "block-d",
    label: "BLOCK D",
    sublabel: "Commercial Plazas",
    type: "residential",
    points: "612,188 764,132 820,256 648,368 564,328",
    labelX: 688,
    labelY: 256,
  },
  {
    id: "overseas",
    label: "OVERSEAS BLOCK",
    sublabel: "2.66M Commercial",
    type: "residential",
    points: "612,462 808,424 854,522 690,598 584,548",
    labelX: 716,
    labelY: 506,
  },
  {
    id: "union-downtown",
    label: "UNION DOWNTOWN",
    sublabel: "4–10M Commercial Spine",
    type: "commercial",
    points: "338,448 568,144 634,162 406,474",
    labelX: 484,
    labelY: 310,
  },
];

export default function InteractiveColonyMap({
  blocks,
  activeBlockId,
  onSelectBlock,
}: InteractiveColonyMapProps) {
  const [layer, setLayer] = useState<MapLayerFilter>("all");
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [zoom, setZoom] = useState<number>(1);
  const [pan, setPan] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [dragging, setDragging] = useState<boolean>(false);
  const [fullscreen, setFullscreen] = useState<boolean>(false);

  const dragOrigin = useRef<{ x: number; y: number; panX: number; panY: number }>({
    x: 0,
    y: 0,
    panX: 0,
    panY: 0,
  });

  const inspectedId = hoveredId ?? activeBlockId;
  const inspectedBlock =
    blocks.find((b) => b.id === inspectedId) ?? blocks[0];
  const activeBlock =
    blocks.find((b) => b.id === activeBlockId) ?? blocks[0];

  const clampPan = (nx: number, ny: number, currentZoom: number) => {
    const maxOffset = Math.max(0, (currentZoom - 1) * 260);
    return {
      x: Math.max(-maxOffset, Math.min(maxOffset, nx)),
      y: Math.max(-maxOffset, Math.min(maxOffset, ny)),
    };
  };

  const handleZoomIn = () => {
    setZoom((prev) => {
      const next = Math.min(2.2, Number((prev + 0.3).toFixed(2)));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const handleZoomOut = () => {
    setZoom((prev) => {
      const next = Math.max(1, Number((prev - 0.3).toFixed(2)));
      setPan((p) => clampPan(p.x, p.y, next));
      return next;
    });
  };

  const handleReset = () => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    if ((e.target as HTMLElement).closest("[data-map-interactive='true']")) {
      return;
    }
    setDragging(true);
    dragOrigin.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
    e.currentTarget.setPointerCapture(e.pointerId);
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging) return;
    const dx = e.clientX - dragOrigin.current.x;
    const dy = e.clientY - dragOrigin.current.y;
    setPan(clampPan(dragOrigin.current.panX + dx, dragOrigin.current.panY + dy, zoom));
  };

  const handlePointerUp = () => setDragging(false);

  const layerChips: { key: MapLayerFilter; label: string }[] = [
    { key: "all", label: "All Zones" },
    { key: "residential", label: "Residential (A–F & Overseas)" },
    { key: "commercial", label: "Commercial Spine" },
    { key: "landmarks", label: "Roads & Landmarks" },
  ];

  const isZoneEmphasized = (z: ZonePolygon) => {
    if (layer === "all") return true;
    if (layer === "residential") return z.type === "residential";
    if (layer === "commercial") return z.type === "commercial" || z.id === "block-c" || z.id === "overseas";
    return false;
  };

  const showLandmarks = layer === "all" || layer === "landmarks";

  const renderBlueprintSvg = (isModal = false) => (
    <svg
      viewBox="0 0 960 660"
      role="img"
      aria-label="Interactive Union Town Lahore Colony Master Plan Blueprint showing Blocks A through F, Overseas Block, Union Downtown Commercial Spine, Main Abdul Sattar Edhi Road and 150-ft Pine Avenue"
      className={`w-full h-auto select-none block ${isModal ? "max-h-[75vh]" : ""}`}
    >
      <defs>
        {/* Subtle Architectural Blueprint Grid */}
        <pattern id="ut-grid-sm" width="24" height="24" patternUnits="userSpaceOnUse">
          <path
            d="M 24 0 L 0 0 0 24"
            fill="none"
            stroke="rgba(212,175,55,0.06)"
            strokeWidth="0.7"
          />
        </pattern>
        <pattern id="ut-grid-lg" width="120" height="120" patternUnits="userSpaceOnUse">
          <rect width="120" height="120" fill="url(#ut-grid-sm)" />
          <path
            d="M 120 0 L 0 0 0 120"
            fill="none"
            stroke="rgba(212,175,55,0.12)"
            strokeWidth="1"
          />
        </pattern>

        {/* Warm Gold Glow Filter for Selected Zone */}
        <filter id="ut-gold-glow" x="-20%" y="-20%" width="140%" height="140%">
          <feDropShadow dx="0" dy="0" stdDeviation="6" floodColor="#D4AF37" floodOpacity="0.65" />
        </filter>

        {/* Commercial Spine Gradient */}
        <linearGradient id="ut-comm-grad" x1="0%" y1="100%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="rgba(212,175,55,0.34)" />
          <stop offset="100%" stopColor="rgba(229,193,88,0.2)" />
        </linearGradient>
      </defs>

      {/* Deep Obsidian Blueprint Canvas */}
      <rect width="960" height="660" fill="#070B12" />
      <rect width="960" height="660" fill="url(#ut-grid-lg)" />

      {/* Outer Society Boundary Contour */}
      <path
        d="M 70,564 L 78,418 L 106,308 L 204,194 L 296,88 L 570,136 L 774,108 L 866,260 L 668,392 L 826,410 L 876,528 L 690,618 L 548,568 L 352,588 Z"
        fill="rgba(15, 32, 61, 0.25)"
        stroke="rgba(212, 175, 55, 0.26)"
        strokeWidth="1.5"
        strokeDasharray="6 5"
      />

      {/* SURROUNDING CONTEXT LABELS (Muted Blueprint Typography) */}
      <g
        fill="rgba(148, 163, 184, 0.55)"
        fontSize="11"
        fontWeight="700"
        letterSpacing="2"
      >
        <text x="115" y="138" transform="rotate(-38 115 138)">
          EDEN PALACE VILLAS
        </text>
        <text x="478" y="64" transform="rotate(8 478 64)">
          RIVER VIEW HOUSING SOCIETY
        </text>
        <text x="802" y="366" transform="rotate(-18 802 366)">
          WAPDA TOWN PHASE II
        </text>
        <text x="72" y="622" fontSize="9.5" letterSpacing="1.6">
          PUNJAB UNIVERSITY EMPLOYEES SOCIETY
        </text>
      </g>

      {/* Directional Connectivity Callouts */}
      <g fill="rgba(212, 175, 55, 0.65)" fontSize="10" fontWeight="700" letterSpacing="1.2">
        <text x="26" y="255">↖ TOWARDS RAIWIND RD</text>
        <text x="698" y="54">↗ TOWARDS JOHAR TOWN / EXPO</text>
        <text x="758" y="626">↘ TOWARDS RING ROAD</text>
      </g>

      {/* ARTERIAL ROAD CORRIDORS */}
      <g
        opacity={layer === "all" || layer === "landmarks" || layer === "commercial" ? 1 : 0.4}
        className="transition-opacity duration-300"
      >
        {/* 150-ft Main Pine Avenue (Bottom-Left into Kadir Topbas Chowk) */}
        <path
          d="M 18,638 Q 180,610 340,564 L 468,598"
          fill="none"
          stroke="#1B283D"
          strokeWidth="22"
          strokeLinecap="round"
        />
        <path
          d="M 18,638 Q 180,610 340,564 L 468,598"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2.4"
          strokeOpacity="0.85"
        />
        <path
          d="M 18,638 Q 180,610 340,564 L 468,598"
          fill="none"
          stroke="#F8EBC0"
          strokeWidth="1"
          strokeDasharray="7 7"
          strokeOpacity="0.65"
        />

        {/* Khayaban-e-Jinnah Road (SE Extension) */}
        <path
          d="M 468,598 Q 680,650 946,560"
          fill="none"
          stroke="#1B283D"
          strokeWidth="16"
        />
        <path
          d="M 468,598 Q 680,650 946,560"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.8"
          strokeOpacity="0.7"
        />

        {/* Main Abdul Sattar Edhi Road (Central Spine SW -> NE) */}
        <path
          d="M 332,576 L 672,118 L 764,34"
          fill="none"
          stroke="#1B283D"
          strokeWidth="26"
          strokeLinecap="round"
        />
        <path
          d="M 332,576 L 672,118 L 764,34"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="2.5"
          strokeOpacity="0.9"
        />
        <path
          d="M 332,576 L 672,118 L 764,34"
          fill="none"
          stroke="#F8EBC0"
          strokeWidth="1.2"
          strokeDasharray="8 7"
          strokeOpacity="0.75"
        />

        {/* Raiwind Road Link West */}
        <path
          d="M 28,284 L 138,322 L 420,382"
          fill="none"
          stroke="#D4AF37"
          strokeWidth="1.5"
          strokeOpacity="0.45"
          strokeDasharray="5 5"
        />

        {/* Road Labels */}
        <text
          x="132"
          y="605"
          fill="#E5C158"
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="1.4"
          transform="rotate(-14 132 605)"
        >
          150-FT MAIN PINE AVENUE
        </text>
        <text
          x="522"
          y="350"
          fill="#F8EBC0"
          fontSize="10.5"
          fontWeight="800"
          letterSpacing="1.6"
          transform="rotate(-53 522 350)"
        >
          MAIN ABDUL SATTAR EDHI ROAD
        </text>
        <text
          x="612"
          y="635"
          fill="rgba(229, 193, 88, 0.78)"
          fontSize="9.5"
          fontWeight="700"
          letterSpacing="1.3"
          transform="rotate(-9 612 635)"
        >
          KHAYABAN-E-JINNAH ROAD
        </text>
      </g>

      {/* CLICKABLE SECTOR POLYGONS (Blocks A–F, Overseas & Union Downtown) */}
      {ZONE_POLYGONS.map((zone) => {
        const isActive = activeBlockId === zone.id;
        const isHovered = hoveredId === zone.id;
        const emphasized = isZoneEmphasized(zone);

        const fill =
          zone.type === "commercial"
            ? isActive || isHovered
              ? "rgba(212, 175, 55, 0.45)"
              : "url(#ut-comm-grad)"
            : isActive
              ? "rgba(212, 175, 55, 0.28)"
              : isHovered
                ? "rgba(212, 175, 55, 0.18)"
                : "rgba(23, 49, 90, 0.52)";

        const stroke =
          isActive
            ? "#F0DA92"
            : isHovered
              ? "#D4AF37"
              : zone.type === "commercial"
                ? "rgba(229, 193, 88, 0.85)"
                : "rgba(148, 163, 184, 0.42)";

        return (
          <g
            key={zone.id}
            data-map-interactive="true"
            role="button"
            tabIndex={0}
            aria-label={`Select ${zone.label} — ${zone.sublabel}`}
            onClick={() => onSelectBlock(zone.id)}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                onSelectBlock(zone.id);
              }
            }}
            onMouseEnter={() => setHoveredId(zone.id)}
            onMouseLeave={() => setHoveredId(null)}
            style={{ cursor: "pointer" }}
            opacity={emphasized || isActive ? 1 : 0.28}
            filter={isActive ? "url(#ut-gold-glow)" : undefined}
            className="transition-all duration-200 focus:outline-none"
          >
            <polygon
              points={zone.points}
              fill={fill}
              stroke={stroke}
              strokeWidth={isActive ? 2.8 : isHovered ? 2.2 : 1.3}
              strokeLinejoin="round"
            />
            <text
              x={zone.labelX}
              y={zone.labelY}
              textAnchor="middle"
              fill={isActive || zone.type === "commercial" ? "#FCF6E3" : "#FFFFFF"}
              fontSize={zone.id === "union-downtown" ? "11" : "13"}
              fontWeight="800"
              letterSpacing="1.2"
              transform={
                zone.id === "union-downtown"
                  ? `rotate(-53 ${zone.labelX} ${zone.labelY})`
                  : undefined
              }
            >
              {zone.label}
            </text>
            <text
              x={zone.labelX}
              y={zone.labelY + 15}
              textAnchor="middle"
              fill={isActive ? "#F0DA92" : "rgba(203, 213, 225, 0.85)"}
              fontSize="9.5"
              fontWeight="600"
              transform={
                zone.id === "union-downtown"
                  ? `rotate(-53 ${zone.labelX} ${zone.labelY + 15})`
                  : undefined
              }
            >
              {zone.sublabel}
            </text>
          </g>
        );
      })}

      {/* EMERALD COMMUNITY PARKS */}
      <g opacity={layer === "all" || layer === "landmarks" || layer === "residential" ? 1 : 0.35}>
        {/* E-Block Inaugurated Community Park */}
        <polygon
          points="446,162 528,176 502,226 426,210"
          fill="rgba(16, 185, 129, 0.42)"
          stroke="#34D399"
          strokeWidth="1.5"
        />
        <text x="476" y="198" textAnchor="middle" fill="#D1FAE5" fontSize="8.5" fontWeight="800">
          E-BLOCK PARK
        </text>

        {/* Block A Park */}
        <rect
          x="138"
          y="452"
          width="36"
          height="24"
          rx="4"
          fill="rgba(16, 185, 129, 0.4)"
          stroke="#34D399"
          strokeWidth="1.2"
        />

        {/* Overseas Park */}
        <polygon
          points="754,484 804,474 816,510 766,522"
          fill="rgba(16, 185, 129, 0.4)"
          stroke="#34D399"
          strokeWidth="1.2"
        />
      </g>

      {/* KEY LANDMARK PINS */}
      {showLandmarks && (
        <g className="pointer-events-none">
          {/* Kadir Topbas Chowk Roundabout */}
          <circle cx="340" cy="564" r="15" fill="#081426" stroke="#D4AF37" strokeWidth="2.5" />
          <circle cx="340" cy="564" r="5" fill="#10B981" />
          <rect x="266" y="584" width="148" height="19" rx="5" fill="rgba(4,10,20,0.9)" stroke="rgba(212,175,55,0.45)" strokeWidth="0.8" />
          <text x="340" y="597" textAnchor="middle" fill="#F0DA92" fontSize="9" fontWeight="800" letterSpacing="0.8">
            KADIR TOPBAS CHOWK
          </text>

          {/* Main Entrance / Clock Tower */}
          <circle cx="598" cy="218" r="8" fill="#D4AF37" stroke="#070B12" strokeWidth="2" />
          <rect x="536" y="186" width="126" height="18" rx="5" fill="rgba(4,10,20,0.92)" stroke="#D4AF37" strokeWidth="0.9" />
          <text x="599" y="198" textAnchor="middle" fill="#FCF6E3" fontSize="8.5" fontWeight="800">
            CLOCK TOWER / ENTRY
          </text>

          {/* Site Office & Corporate HQ (Block B) */}
          <circle cx="488" cy="492" r="6" fill="#34D399" stroke="#070B12" strokeWidth="1.8" />
          <rect x="424" y="502" width="126" height="17" rx="4" fill="rgba(4,10,20,0.88)" stroke="rgba(52,211,153,0.5)" strokeWidth="0.8" />
          <text x="487" y="513.5" textAnchor="middle" fill="#A7F3D0" fontSize="8" fontWeight="700">
            SITE OFFICE &amp; CORP HQ
          </text>

          {/* Grand Mosque Pin (C/E Axis) */}
          <circle cx="366" cy="346" r="5.5" fill="#F0DA92" stroke="#070B12" strokeWidth="1.5" />
          <rect x="314" y="322" width="96" height="16" rx="4" fill="rgba(4,10,20,0.88)" stroke="rgba(212,175,55,0.4)" strokeWidth="0.8" />
          <text x="362" y="333" textAnchor="middle" fill="#F8EBC0" fontSize="8" fontWeight="700">
            GRAND MOSQUE
          </text>
        </g>
      )}

      {/* MINIMAL COMPASS ROSE (Top-Right) */}
      <g transform="translate(894, 62)">
        <circle r="24" fill="rgba(4,10,20,0.85)" stroke="rgba(212,175,55,0.45)" strokeWidth="1.2" />
        <polygon points="0,-16 4,-2 0,-5 -4,-2" fill="#D4AF37" />
        <polygon points="0,16 4,2 0,5 -4,2" fill="rgba(148,163,184,0.45)" />
        <text y="-28" textAnchor="middle" fill="#F0DA92" fontSize="11" fontWeight="800">
          N
        </text>
      </g>

      {/* BLUEPRINT TITLE BLOCK (Top-Left) */}
      <g transform="translate(22, 22)">
        <rect
          width="216"
          height="52"
          rx="10"
          fill="rgba(4,10,20,0.88)"
          stroke="rgba(212,175,55,0.35)"
          strokeWidth="1"
        />
        <text x="14" y="23" fill="#D4AF37" fontSize="10" fontWeight="800" letterSpacing="1.8">
          UNION TOWN LAHORE
        </text>
        <text x="14" y="39" fill="#CBD5E1" fontSize="9" fontWeight="600">
          Interactive Sector Blueprint • LDA Approved
        </text>
      </g>
    </svg>
  );

  return (
    <div className="bg-[#0B0D10] rounded-3xl border border-gold-500/30 shadow-luxury-dark overflow-hidden">
      {/* Layer Filter Chips + Zoom Controls Toolbar */}
      <div className="px-4 sm:px-5 py-3.5 bg-navy-950 border-b border-gold-500/20 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <Layers className="w-3.5 h-3.5 text-gold-400 mr-1 hidden sm:block shrink-0" />
          {layerChips.map((chip) => (
            <button
              key={chip.key}
              type="button"
              onClick={() => setLayer(chip.key)}
              className={`px-2.5 sm:px-3 py-1.5 rounded-lg text-[11px] font-bold transition-all border ${
                layer === chip.key
                  ? "bg-gold-500 text-navy-950 border-gold-400 shadow-sm"
                  : "bg-navy-900/90 text-slate-300 border-white/10 hover:border-gold-500/40"
              }`}
            >
              {chip.label}
            </button>
          ))}
        </div>

        {/* Zoom / Reset / Fullscreen Controls */}
        <div className="flex items-center justify-between sm:justify-end gap-1.5">
          <div className="flex items-center gap-1">
            <button
              type="button"
              onClick={handleZoomOut}
              disabled={zoom <= 1}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white transition-colors"
              aria-label="Zoom out interactive colony map"
            >
              <ZoomOut className="w-4 h-4" />
            </button>
            <span className="text-xs font-mono text-gold-300 px-1.5 tabular-nums min-w-[44px] text-center">
              {Math.round(zoom * 100)}%
            </span>
            <button
              type="button"
              onClick={handleZoomIn}
              disabled={zoom >= 2.2}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-35 text-white transition-colors"
              aria-label="Zoom in interactive colony map"
            >
              <ZoomIn className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={handleReset}
              className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
              aria-label="Reset map zoom and pan"
            >
              <RotateCcw className="w-4 h-4" />
            </button>
          </div>

          <button
            type="button"
            onClick={() => setFullscreen(true)}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 text-[11px] font-extrabold transition-colors ml-1"
            aria-label="Open interactive colony map in full screen"
          >
            <Maximize2 className="w-3.5 h-3.5" />
            <span className="hidden sm:inline">Full Screen</span>
          </button>
        </div>
      </div>

      {/* Bounded Pan/Zoom SVG Viewport — Strictly overflow-hidden to guarantee zero horizontal page scroll */}
      <div
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className={`relative overflow-hidden bg-[#070B12] ${
          zoom > 1 ? (dragging ? "cursor-grabbing touch-none" : "cursor-grab touch-none") : "cursor-default"
        }`}
      >
        <div
          style={{
            transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
            transformOrigin: "center center",
            transition: dragging ? "none" : "transform 220ms ease-out",
          }}
          className="w-full"
        >
          {renderBlueprintSvg(false)}
        </div>

        {/* Pan Hint when Zoomed */}
        {zoom > 1 && (
          <div className="absolute top-3 left-1/2 -translate-x-1/2 pointer-events-none inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/90 border border-gold-500/40 text-[11px] font-semibold text-gold-200 shadow-lg">
            <Move className="w-3 h-3 text-gold-400" />
            <span>Drag to pan map</span>
          </div>
        )}

        {/* Desktop Floating Contextual Block Inspector Card */}
        <div className="hidden md:block absolute bottom-4 left-4 z-10 w-[300px] rounded-2xl bg-[#0B0D10]/92 backdrop-blur-md border border-gold-500/40 p-4 shadow-luxury-dark space-y-2.5">
          <div className="flex items-start justify-between gap-2">
            <div>
              <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold-400 block">
                {inspectedBlock.zoneType === "commercial" ? "Commercial Belt" : "Selected Sector"}
              </span>
              <h3 className="font-serif text-lg font-bold text-white leading-tight">
                {inspectedBlock.name}
              </h3>
            </div>
            <span className="px-2 py-0.5 rounded-md bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-extrabold tabular-nums shrink-0">
              {inspectedBlock.progress}% Dev
            </span>
          </div>

          <p className="text-[11px] font-semibold text-gold-200">
            Sizes: <span className="text-white">{inspectedBlock.availableSizes}</span>
          </p>

          <p className="text-[11px] text-slate-300 leading-relaxed line-clamp-2">
            {inspectedBlock.highlight}
          </p>

          <a
            href={buildWhatsAppUrl(
              `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I selected ${inspectedBlock.name} on the Union Town interactive map. Please share current plot availability & rates.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-extrabold text-[11px] transition-colors"
          >
            <MessageCircle className="w-3.5 h-3.5" />
            <span>Check {inspectedBlock.shortLabel} Availability</span>
          </a>
        </div>
      </div>

      {/* Mobile Docked Contextual Inspector Card (Never cramped or clipped on 390px!) */}
      <div className="md:hidden p-4 bg-[#111419] border-t border-gold-500/25 space-y-3">
        <div className="flex items-start justify-between gap-2">
          <div>
            <span className="text-[10px] font-extrabold uppercase tracking-widest text-gold-400 block">
              Tapped Sector Overview
            </span>
            <h3 className="font-serif text-lg font-bold text-white leading-tight">
              {activeBlock.name}
            </h3>
          </div>
          <span className="px-2.5 py-1 rounded-lg bg-emerald-950/80 border border-emerald-500/40 text-emerald-300 text-[11px] font-extrabold tabular-nums shrink-0">
            {activeBlock.progress}% Active
          </span>
        </div>

        <p className="text-xs font-semibold text-gold-200">
          Available Sizes: <span className="text-white">{activeBlock.availableSizes}</span>
        </p>

        <p className="text-xs text-slate-300 leading-relaxed">
          {activeBlock.highlight}
        </p>

        <a
          href={buildWhatsAppUrl(
            `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I tapped ${activeBlock.name} on the Union Town interactive map. Please share current plot availability & rates.`
          )}
          target="_blank"
          rel="noopener noreferrer"
          className="w-full inline-flex items-center justify-center gap-2 py-2.5 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-extrabold text-xs transition-colors"
        >
          <MessageCircle className="w-4 h-4" />
          <span>Check {activeBlock.shortLabel} Availability</span>
        </a>
      </div>

      {/* Clean Blueprint Legend Bar */}
      <div className="px-4 sm:px-5 py-3 bg-navy-950 border-t border-white/10 flex flex-wrap items-center justify-between gap-x-5 gap-y-2 text-[11px] text-slate-300">
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1.5">
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-[#17315A] border border-slate-400/60" />
            Residential (A–F &amp; Overseas)
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-gold-500/40 border border-gold-400" />
            Union Downtown Commercial
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-3 h-3 rounded-sm bg-emerald-500/50 border border-emerald-400" />
            Community Parks
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="w-4 h-0.5 bg-gold-400" />
            Arterial Roads
          </span>
        </div>
        <span className="text-gold-300 font-semibold">
          Tap any sector to sync status →
        </span>
      </div>

      {/* Full-Screen Interactive Map Modal */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex flex-col p-4 sm:p-6"
          onClick={() => setFullscreen(false)}
        >
          <div
            className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-gold-500/25 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-serif text-base sm:text-xl font-bold text-white">
                Union Town Lahore — Interactive Colony Blueprint
              </h3>
              <p className="text-xs text-gold-300">
                Click any sector (A–F, Overseas or Union Downtown) to inspect live development
              </p>
            </div>
            <button
              type="button"
              onClick={() => setFullscreen(false)}
              className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
              aria-label="Close full screen interactive map"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div
            className="flex-1 overflow-hidden mt-4 rounded-2xl bg-[#070B12] border border-gold-500/30 max-w-7xl w-full mx-auto flex items-center justify-center p-2"
            onClick={(e) => e.stopPropagation()}
          >
            {renderBlueprintSvg(true)}
          </div>
        </div>
      )}
    </div>
  );
}
