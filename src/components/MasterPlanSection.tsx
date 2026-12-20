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
  Compass,
  FileText,
} from "lucide-react";
import {
  UNION_TOWN_BLOCKS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/unionTownData";
import InteractiveColonyMap from "@/components/InteractiveColonyMap";

type MasterPlanMode = "interactive" | "cad";

export default function MasterPlanSection() {
  const [viewMode, setViewMode] = useState<MasterPlanMode>("interactive");
  const [cadZoom, setCadZoom] = useState<number>(1);
  const [cadFullscreen, setCadFullscreen] = useState<boolean>(false);
  const [activeBlockId, setActiveBlockId] = useState<string>(UNION_TOWN_BLOCKS[0].id);

  const activeBlock =
    UNION_TOWN_BLOCKS.find((b) => b.id === activeBlockId) ?? UNION_TOWN_BLOCKS[0];

  const handleCadZoomIn = () =>
    setCadZoom((z) => Math.min(2.6, Number((z + 0.35).toFixed(2))));
  const handleCadZoomOut = () =>
    setCadZoom((z) => Math.max(1, Number((z - 0.35).toFixed(2))));
  const handleCadReset = () => setCadZoom(1);

  return (
    <section
      id="master-plan"
      className="scroll-mt-24 py-20 lg:py-24 bg-ivory-50 relative border-b border-ivory-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header + Dual-View Toggle */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900 text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
              <Map className="w-4 h-4 text-gold-400" />
              <span>LDA Approved Layout • Blocks A–F &amp; Overseas</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
              Union Town Master Plan &amp; Block Status
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Explore our interactive sector blueprint covering{" "}
              <strong className="text-navy-950">Blocks A, B, C, D, E, F</strong>,{" "}
              <strong className="text-navy-950">Overseas Block</strong>, and the{" "}
              <strong className="text-navy-950">Union Downtown Commercial Spine</strong>{" "}
              — or switch to the official Union Developers CAD layout for exact plot numbers.
            </p>
          </div>

          {/* Dual-View Segmented Toggle + CAD PDF Download */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 shrink-0">
            <div
              role="tablist"
              aria-label="Master plan view mode"
              className="inline-flex p-1 rounded-xl bg-navy-950 border border-gold-500/35 shadow-md"
            >
              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "interactive"}
                onClick={() => setViewMode("interactive")}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-extrabold transition-all ${
                  viewMode === "interactive"
                    ? "bg-gold-500 text-navy-950 shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <Compass className="w-4 h-4 shrink-0" />
                <span>Interactive Colony Map</span>
              </button>

              <button
                type="button"
                role="tab"
                aria-selected={viewMode === "cad"}
                onClick={() => setViewMode("cad")}
                className={`flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-lg text-xs font-extrabold transition-all ${
                  viewMode === "cad"
                    ? "bg-gold-500 text-navy-950 shadow-sm"
                    : "text-slate-300 hover:text-white"
                }`}
              >
                <FileText className="w-4 h-4 shrink-0" />
                <span>Official CAD Layout</span>
              </button>
            </div>

            <a
              href="/docs/union-town-master-plan.pdf"
              download="Union-Town-Lahore-Official-Master-Plan.pdf"
              className="inline-flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white hover:bg-gold-100 text-navy-950 border border-ivory-200 hover:border-gold-500/60 font-bold text-xs shadow-sm transition-colors"
            >
              <Download className="w-4 h-4 text-gold-700 shrink-0" />
              <span>Download Full CAD PDF</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Default Interactive Colony Map OR Official CAD Layout */}
          <div className="lg:col-span-7 min-w-0">
            {viewMode === "interactive" ? (
              <InteractiveColonyMap
                blocks={UNION_TOWN_BLOCKS}
                activeBlockId={activeBlockId}
                onSelectBlock={setActiveBlockId}
              />
            ) : (
              <div className="bg-white rounded-3xl border border-ivory-200 shadow-luxury overflow-hidden">
                {/* CAD Viewer Toolbar */}
                <div className="px-4 sm:px-5 py-3 bg-navy-950 text-white flex items-center justify-between gap-2 border-b border-gold-500/20">
                  <span className="text-xs font-semibold text-gold-300 truncate">
                    Official Union Developers CAD Layout (UT MP + ADP)
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      type="button"
                      onClick={handleCadZoomOut}
                      disabled={cadZoom <= 1}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white transition-colors"
                      aria-label="Zoom out official CAD map"
                    >
                      <ZoomOut className="w-4 h-4" />
                    </button>
                    <span className="text-xs font-mono text-gold-200 px-1.5 tabular-nums">
                      {Math.round(cadZoom * 100)}%
                    </span>
                    <button
                      type="button"
                      onClick={handleCadZoomIn}
                      disabled={cadZoom >= 2.6}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 disabled:opacity-40 text-white transition-colors"
                      aria-label="Zoom in official CAD map"
                    >
                      <ZoomIn className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={handleCadReset}
                      className="p-1.5 rounded-lg bg-white/10 hover:bg-white/20 text-white transition-colors"
                      aria-label="Reset official CAD zoom"
                    >
                      <RotateCcw className="w-4 h-4" />
                    </button>
                    <button
                      type="button"
                      onClick={() => setCadFullscreen(true)}
                      className="p-1.5 rounded-lg bg-gold-500 hover:bg-gold-400 text-navy-950 transition-colors ml-1"
                      aria-label="Expand official CAD master plan fullscreen"
                    >
                      <Maximize2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Scrollable / Zoomable CAD Viewport */}
                <div className="h-[460px] sm:h-[540px] overflow-auto bg-slate-100 relative p-3">
                  <div
                    style={{
                      width: `${cadZoom * 100}%`,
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
                  <span>Use Zoom or Full-Screen to inspect stamped plot numbers.</span>
                  <a
                    href={buildWhatsAppUrl(
                      `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! Please mark the best available plot location on the Union Town Official CAD Master Plan for me.`
                    )}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-bold text-navy-900 hover:text-gold-700 underline"
                  >
                    Request Marked Plot Location →
                  </a>
                </div>
              </div>
            )}
          </div>

          {/* Right: Live Block-by-Block Ground Status (Synced Two-Way with Map!) */}
          <div className="lg:col-span-5 min-w-0">
            <div className="bg-[#0B0D10] text-white rounded-3xl border border-gold-500/30 p-5 sm:p-6 shadow-luxury-dark space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-gold-400 text-xs font-extrabold uppercase tracking-widest">
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Live Block-by-Block Ground Status</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  Map Synced
                </span>
              </div>

              {/* Block Selector Pills (Includes Blocks A, B, C, D, E, F, Overseas & Downtown) */}
              <div className="grid grid-cols-4 gap-2">
                {UNION_TOWN_BLOCKS.map((block) => (
                  <button
                    key={block.id}
                    type="button"
                    onClick={() => setActiveBlockId(block.id)}
                    className={`py-2 px-1.5 rounded-xl text-[11px] font-extrabold transition-all border truncate ${
                      activeBlock.id === block.id
                        ? "bg-gold-500 text-navy-950 border-gold-400 shadow-md"
                        : "bg-[#111419] text-slate-300 border-white/10 hover:border-gold-500/45"
                    }`}
                  >
                    {block.shortLabel}
                  </button>
                ))}
              </div>

              {/* Active Block Card */}
              <div className="rounded-2xl bg-[#111419] border border-white/10 p-5 space-y-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {activeBlock.name}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-400 mt-0.5">
                      {activeBlock.status}
                    </p>
                  </div>
                  <span className="px-2.5 py-1 rounded-lg bg-gold-500/15 border border-gold-500/35 text-gold-300 text-xs font-extrabold tabular-nums shrink-0">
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

                <div className="text-xs text-slate-300 flex items-center justify-between gap-2 bg-navy-950/80 border border-white/10 rounded-xl px-3.5 py-2.5">
                  <span className="text-slate-400 font-medium">Available Inventory:</span>
                  <span className="font-bold text-gold-300 text-right">
                    {activeBlock.availableSizes}
                  </span>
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
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:brightness-110 text-navy-950 font-extrabold text-xs sm:text-sm transition-all shadow-gold-glow"
              >
                <MessageCircle className="w-4 h-4 fill-navy-950/15" />
                <span>Check {activeBlock.name} Availability</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Fullscreen Official CAD Lightbox */}
      {cadFullscreen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/95 backdrop-blur-md flex flex-col p-4 sm:p-6"
          onClick={() => setCadFullscreen(false)}
        >
          <div
            className="max-w-7xl w-full mx-auto flex items-center justify-between gap-4 pb-3 border-b border-white/15 text-white"
            onClick={(e) => e.stopPropagation()}
          >
            <div>
              <h3 className="font-bold text-sm sm:text-base">
                Union Town Lahore — Full Resolution Official CAD Master Plan
              </h3>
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
                type="button"
                onClick={() => setCadFullscreen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close fullscreen CAD map"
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
