"use client";

import React, { useState } from "react";
import {
  Map,
  ZoomIn,
  ZoomOut,
  RotateCcw,
  Maximize2,
  Download,
  X,
  CheckCircle2,
  MessageCircle,
  Layers,
} from "lucide-react";
import {
  UNION_TOWN_BLOCKS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/unionTownData";

export default function MasterPlanSection() {
  const [zoom, setZoom] = useState<number>(1);
  const [fullscreen, setFullscreen] = useState<boolean>(false);
  const [activeBlockId, setActiveBlockId] = useState<string>(UNION_TOWN_BLOCKS[0].id);

  const activeBlock =
    UNION_TOWN_BLOCKS.find((b) => b.id === activeBlockId) ?? UNION_TOWN_BLOCKS[0];

  const handleZoomIn = () => setZoom((z) => Math.min(2.6, Number((z + 0.35).toFixed(2))));
  const handleZoomOut = () => setZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
  const handleReset = () => setZoom(1);

  return (
    <section
      id="master-plan"
      className="py-20 lg:py-24 bg-ivory-50 relative border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900 text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
              <Map className="w-4 h-4 text-gold-400" />
              <span>Official CAD Master Plan • Dec 2026 Layout</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
              Union Town Master Plan &amp; Block Status
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Inspect the complete LDA-approved CAD master layout covering{" "}
              <strong className="text-navy-950">Blocks A, B, C, D, E, F</strong> and{" "}
              <strong className="text-navy-950">Overseas Block</strong> — surrounded by
              Wapda Town Ph-II, Eden Palace Villas, River View Society, Pine Avenue &amp;
              Main Abdul Sattar Edhi Road.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
            <a
              href="/docs/union-town-master-plan.pdf"
              download="Union-Town-Lahore-Official-Master-Plan.pdf"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-navy-950 hover:bg-navy-800 text-gold-300 font-bold text-xs sm:text-sm shadow-md transition-colors"
            >
              <Download className="w-4 h-4 text-gold-400" />
              <span>Download Full CAD PDF</span>
            </a>

            <button
              onClick={() => setFullscreen(true)}
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-white hover:bg-gold-100 text-navy-950 border border-ivory-200 hover:border-gold-500/50 font-bold text-xs sm:text-sm transition-colors"
            >
              <Maximize2 className="w-4 h-4 text-gold-700" />
              <span>Full-Screen Zoom</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Interactive Zoomable Master Plan Canvas */}
          <div className="lg:col-span-7 bg-white rounded-3xl border border-ivory-200 shadow-luxury overflow-hidden">
            {/* Viewer Toolbar */}
            <div className="px-4 sm:px-5 py-3 bg-navy-950 text-white flex items-center justify-between gap-2 border-b border-gold-500/20">
              <span className="text-xs font-semibold text-gold-300 truncate">
                Union Town Approved Layout (UT MP + ADP)
              </span>
              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleZoomOut}
                  disabled={zoom <= 1}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white transition-colors"
                  aria-label="Zoom out map"
                >
                  <ZoomOut className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-gold-200 px-1.5 tabular-nums">
                  {Math.round(zoom * 100)}%
                </span>
                <button
                  onClick={handleZoomIn}
                  disabled={zoom >= 2.6}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white transition-colors"
                  aria-label="Zoom in map"
                >
                  <ZoomIn className="w-4 h-4" />
                </button>
                <button
                  onClick={handleReset}
                  className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                  aria-label="Reset zoom"
                >
                  <RotateCcw className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setFullscreen(true)}
                  className="p-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 transition-colors ml-1"
                  aria-label="Expand master plan fullscreen"
                >
                  <Maximize2 className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Scrollable / Zoomable Viewport */}
            <div className="h-[460px] sm:h-[560px] overflow-auto bg-slate-100 relative p-3">
              <div
                style={{
                  width: `${zoom * 100}%`,
                  transition: "width 200ms ease-out",
                }}
                className="mx-auto"
              >
                <img
                  src="/images/union-town-master-plan-preview.webp"
                  alt="Union Town Lahore Official CAD Master Plan showing Blocks A through F, Overseas Block, Pine Avenue and Abdul Sattar Edhi Road"
                  width={1400}
                  height={1978}
                  decoding="async"
                  className="w-full h-auto rounded-xl shadow-md border border-slate-200 bg-white"
                  loading="lazy"
                />
              </div>
            </div>

            <div className="px-5 py-3 bg-ivory-50 border-t border-ivory-200 flex flex-wrap items-center justify-between gap-2 text-xs text-slate-600">
              <span>Use Zoom controls or Full-Screen to read individual plot numbers.</span>
              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! Please mark the best available plot location on the Union Town Master Plan for me.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="font-bold text-navy-900 hover:text-gold-700 underline"
              >
                Request Marked Plot Location →
              </a>
            </div>
          </div>

          {/* Right: Block-by-Block Development Status */}
          <div className="lg:col-span-5 space-y-5">
            <div className="bg-navy-950 text-white rounded-3xl border border-gold-500/30 p-6 shadow-luxury-dark space-y-5">
              <div className="flex items-center gap-2 text-gold-400 text-xs font-extrabold uppercase tracking-widest">
                <Layers className="w-4 h-4" />
                <span>Live Block-by-Block Ground Status</span>
              </div>

              {/* Block Selector Pills */}
              <div className="grid grid-cols-3 gap-2">
                {UNION_TOWN_BLOCKS.map((block) => (
                  <button
                    key={block.id}
                    onClick={() => setActiveBlockId(block.id)}
                    className={`py-2.5 px-2 rounded-xl text-xs font-extrabold transition-all border ${
                      activeBlock.id === block.id
                        ? "bg-gold-500 text-navy-950 border-gold-400 shadow-md"
                        : "bg-navy-900 text-slate-300 border-white/10 hover:border-gold-500/40"
                    }`}
                  >
                    {block.name}
                  </button>
                ))}
              </div>

              {/* Active Block Card */}
              <div className="rounded-2xl bg-navy-900 border border-white/10 p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {activeBlock.name}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-400 mt-0.5">
                      {activeBlock.status}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-gold-500/15 border border-gold-500/35 text-gold-300 text-xs font-extrabold tabular-nums">
                    {activeBlock.progress}% Active
                  </span>
                </div>

                {/* Progress Bar */}
                <div className="w-full h-2 rounded-full bg-navy-950 overflow-hidden border border-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-emerald-400 transition-all duration-500"
                    style={{ width: `${activeBlock.progress}%` }}
                  />
                </div>

                <p className="text-xs text-gold-200 font-medium bg-gold-500/10 border border-gold-500/20 rounded-xl p-3">
                  {activeBlock.highlight}
                </p>

                <ul className="space-y-2.5 text-xs text-slate-200">
                  {activeBlock.details.map((d) => (
                    <li key={d} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! Please share current plot availability and ground rates for ${activeBlock.name} in Union Town Lahore.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs sm:text-sm transition-colors shadow-lg"
              >
                <MessageCircle className="w-4 h-4 fill-white/20" />
                <span>Check {activeBlock.name} Plot Availability</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Master Plan Lightbox */}
      {fullscreen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex flex-col p-4 sm:p-6"
          onClick={() => setFullscreen(false)}
        >
          <div
            className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-white/15 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h4 className="font-bold text-sm sm:text-base">
                Union Town Lahore — Full Resolution Official Master Plan
              </h4>
              <p className="text-xs text-gold-300">
                Pinch or scroll to inspect plot cuttings &amp; road widths
              </p>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="/docs/union-town-master-plan.pdf"
                download="Union-Town-Lahore-Official-Master-Plan.pdf"
                className="px-3.5 py-2 rounded-xl bg-gold-500 text-navy-950 text-xs font-extrabold"
              >
                Download PDF
              </a>
              <button
                onClick={() => setFullscreen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close fullscreen map"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          <div
            className="flex-1 overflow-auto mt-4 rounded-2xl bg-white p-2 max-w-7xl w-full mx-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src="/images/union-town-master-plan-full.webp"
              alt="Union Town Lahore Master Plan Full Resolution"
              decoding="async"
              className="w-full h-auto max-w-none"
            />
          </div>
        </div>
      )}
    </section>
  );
}
