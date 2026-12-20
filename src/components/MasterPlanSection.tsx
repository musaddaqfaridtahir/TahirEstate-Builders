"use client";

import React, { useState } from "react";
import {
  Map,
  Download,
  CheckCircle2,
  MessageCircle,
  Layers,
} from "lucide-react";
import {
  UNION_TOWN_BLOCKS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/unionTownData";
import InteractiveCadViewer from "@/components/InteractiveCadViewer";

export default function MasterPlanSection() {
  // focusKey controls the CAD camera ("full-colony" initially, or any specific block ID)
  const [focusKey, setFocusKey] = useState<string>("full-colony");
  // activeBlockId controls the Live Block-by-Block Ground Status card
  const [activeBlockId, setActiveBlockId] = useState<string>(UNION_TOWN_BLOCKS[0].id);

  const activeBlock =
    UNION_TOWN_BLOCKS.find((b) => b.id === activeBlockId) ?? UNION_TOWN_BLOCKS[0];

  // Two-way sync handlers
  const handleSelectFocusFromMap = (key: string) => {
    setFocusKey(key);
    if (key !== "full-colony") {
      setActiveBlockId(key);
    }
  };

  const handleSelectBlockFromTabs = (blockId: string) => {
    setActiveBlockId(blockId);
    setFocusKey(blockId);
  };

  return (
    <section
      id="master-plan"
      className="scroll-mt-24 py-20 lg:py-24 bg-ivory-50 relative border-b border-ivory-200 overflow-x-clip"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B0D10] text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
              <Map className="w-4 h-4 text-gold-400" />
              <span>Deep-Zoom Official CAD Master Plan • LDA Approved</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
              Union Town Master Plan &amp; Block Status
            </h2>
            <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
              Inspect exact plot numbers, street widths, mosques, parks, and main roads
              directly on the official Union Developers CAD layout — tap any block to
              fly straight to its ground coordinates across{" "}
              <strong className="text-navy-950">Blocks A–F</strong>,{" "}
              <strong className="text-navy-950">Overseas Block</strong> &amp;{" "}
              <strong className="text-navy-950">Union Downtown</strong>.
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/docs/union-town-master-plan.pdf"
              download="Union-Town-Lahore-Official-Master-Plan.pdf"
              className="inline-flex items-center justify-center gap-2 px-5 py-3.5 rounded-xl bg-[#0B0D10] hover:bg-navy-800 text-gold-300 font-extrabold text-xs sm:text-sm shadow-md transition-colors"
            >
              <Download className="w-4 h-4 text-gold-400 shrink-0" />
              <span>Download Full CAD PDF</span>
            </a>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Pro Interactive Deep-Zoom Official CAD Master Plan Viewer */}
          <div className="lg:col-span-7 min-w-0">
            <InteractiveCadViewer
              focusKey={focusKey}
              onSelectFocus={handleSelectFocusFromMap}
            />
          </div>

          {/* Right: Live Block-by-Block Ground Status (Synced Two-Way with CAD Camera!) */}
          <div className="lg:col-span-5 min-w-0">
            <div className="bg-[#0B0D10] text-white rounded-3xl border border-gold-500/30 p-5 sm:p-6 shadow-luxury-dark space-y-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-gold-400 text-xs font-extrabold uppercase tracking-widest">
                  <Layers className="w-4 h-4 shrink-0" />
                  <span>Live Block-by-Block Ground Status</span>
                </div>
                <span className="text-[10px] font-bold text-emerald-400 bg-emerald-950/70 border border-emerald-500/30 px-2 py-0.5 rounded-full">
                  CAD Synced
                </span>
              </div>

              {/* Block Selector Tabs (Blocks A–F, Overseas & Downtown) */}
              <div className="grid grid-cols-4 gap-2">
                {UNION_TOWN_BLOCKS.map((block) => (
                  <button
                    key={block.id}
                    type="button"
                    onClick={() => handleSelectBlockFromTabs(block.id)}
                    className={`py-2 px-1.5 rounded-xl text-[11px] font-extrabold transition-all border truncate ${
                      activeBlock.id === block.id
                        ? "bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0B0D10] border-gold-400 shadow-md"
                        : "bg-[#111419] text-slate-300 border-white/10 hover:border-gold-500/45"
                    }`}
                  >
                    {block.shortLabel}
                  </button>
                ))}
              </div>

              {/* Active Block Ground Status Card */}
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
                <div className="w-full h-2 rounded-full bg-[#0B0D10] overflow-hidden border border-white/10">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-gold-600 via-gold-400 to-emerald-400 transition-all duration-500"
                    style={{ width: `${activeBlock.progress}%` }}
                  />
                </div>

                <div className="text-xs text-slate-300 flex items-center justify-between gap-2 bg-[#0B0D10]/85 border border-white/10 rounded-xl px-3.5 py-2.5">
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
                  `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I inspected ${activeBlock.name} on the Official CAD Master Plan. Please share current plot availability and ground rates.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 py-3.5 px-5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] hover:brightness-110 text-[#0B0D10] font-extrabold text-xs sm:text-sm transition-all shadow-gold-glow"
              >
                <MessageCircle className="w-4 h-4 fill-navy-950/15" />
                <span>Check {activeBlock.name} Availability</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
