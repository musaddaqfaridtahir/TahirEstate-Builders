"use client";

import React, { useState } from "react";
import {
  ShieldCheck,
  MessageCircle,
  CheckCircle2,
  ArrowUpRight,
  FileImage,
  X,
  Globe,
  Building2,
  Calculator,
  ExternalLink,
} from "lucide-react";
import {
  UNION_TOWN_PLOTS,
  CURRENCIES,
  CurrencyCode,
  PlotCategory,
  UnionTownPlot,
  SITE_CONFIG,
  formatMoney,
  formatCompactPKR,
  buildWhatsAppUrl,
} from "@/data/unionTownData";

type FilterTab = "All" | PlotCategory;

export default function PlotsAndPricing() {
  // Default to Residential Plots (4) so mobile visitors don't scroll 13 cards before Map & Videos
  const [activeTab, setActiveTab] = useState<FilterTab>("Residential");
  const [currency, setCurrency] = useState<CurrencyCode>("PKR");
  const [sheetOpen, setSheetOpen] = useState(false);

  const tabs: { key: FilterTab; label: string; count: number }[] = [
    {
      key: "Residential",
      label: "Residential Plots",
      count: UNION_TOWN_PLOTS.filter((p) => p.category === "Residential").length,
    },
    {
      key: "Commercial Block",
      label: "Overseas & C Commercial",
      count: UNION_TOWN_PLOTS.filter((p) => p.category === "Commercial Block").length,
    },
    {
      key: "Union Downtown",
      label: "Union Downtown & Pine Ave",
      count: UNION_TOWN_PLOTS.filter((p) => p.category === "Union Downtown").length,
    },
    { key: "All", label: "All Inventory", count: UNION_TOWN_PLOTS.length },
  ];

  const filteredPlots =
    activeTab === "All"
      ? UNION_TOWN_PLOTS
      : UNION_TOWN_PLOTS.filter((p) => p.category === activeTab);

  const getPlotWhatsAppLink = (plot: UnionTownPlot) =>
    buildWhatsAppUrl(
      `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib!\n` +
        `I am interested in the *${plot.title}* (${plot.subLocation}) in Union Town Lahore.\n` +
        `- Total Price: ${formatMoney(plot.totalPrice, "PKR")} (${formatCompactPKR(plot.totalPrice)})\n` +
        `- Down Payment: ${formatMoney(plot.downPayment, "PKR")}\n` +
        `- ${plot.quarterlyCount} Quarterly Installments: ${formatMoney(plot.quarterlyAmount, "PKR")}\n` +
        `- Yearly Installment: ${formatMoney(plot.yearlyAmount, "PKR")}\n` +
        `Please share current availability, plot location on map, and booking procedure.`
    );

  const handleSelectForCalculator = (plotId: string) => {
    if (typeof window !== "undefined") {
      window.dispatchEvent(
        new CustomEvent("select-union-town-plot", { detail: plotId })
      );
    }
  };

  return (
    <section
      id="plots"
      className="scroll-mt-24 py-20 lg:py-24 bg-ivory-50 relative border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-10 space-y-4">
          <div className="inline-flex flex-wrap items-center justify-center gap-2 px-4 py-1.5 rounded-full bg-[#0B0D10] text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>Official 2-Year Payment Plan • LDA Approved</span>
          </div>

          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 tracking-tight">
            Union Town Lahore Plot Inventory &amp; Pricing
          </h2>

          <p className="text-sm sm:text-base text-slate-600 leading-relaxed">
            Verified residential plots (3 Marla to 1 Kanal) across Blocks A–F and
            high-yield commercial plots in Overseas Block, C Block, Main Abdul Sattar
            Edhi Road &amp; 150-ft Pine Avenue.{" "}
            <a
              href={SITE_CONFIG.ldaVerificationUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-navy-900 underline decoration-gold-600/60 hover:text-gold-700"
            >
              <span>Verify LDA Approved Scheme (1,532.3 Kanal)</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>

        {/* Control Bar: Category Filters + Overseas Currency Switcher + Official Rate Sheet */}
        <div className="bg-white rounded-2xl border border-ivory-200 shadow-luxury p-4 sm:p-5 mb-10 flex flex-col lg:flex-row items-stretch lg:items-center justify-between gap-4">
          {/* Category Filter Pills */}
          <div className="flex flex-wrap items-center gap-2">
            {tabs.map((tab) => (
              <button
                key={tab.key}
                type="button"
                onClick={() => setActiveTab(tab.key)}
                className={`px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border ${
                  activeTab === tab.key
                    ? "bg-[#0B0D10] text-gold-300 border-[#0B0D10] shadow-md"
                    : "bg-ivory-50 text-navy-800 border-ivory-200 hover:border-gold-500/60"
                }`}
              >
                {tab.label}{" "}
                <span className="opacity-70 text-[11px] ml-0.5">({tab.count})</span>
              </button>
            ))}
          </div>

          {/* Right Controls: Currency Switcher + Rate Sheet Modal Button */}
          <div className="flex flex-wrap items-center justify-between lg:justify-end gap-3 pt-2 lg:pt-0 border-t lg:border-t-0 border-ivory-200">
            <div className="flex items-center gap-1 bg-ivory-100 p-1 rounded-xl border border-ivory-200">
              <Globe className="w-3.5 h-3.5 text-navy-700 ml-1.5 mr-0.5 hidden sm:block" />
              {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
                <button
                  key={code}
                  type="button"
                  onClick={() => setCurrency(code)}
                  className={`px-2.5 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                    currency === code
                      ? "bg-[#0B0D10] text-gold-300 shadow-sm"
                      : "text-navy-700 hover:bg-white"
                  }`}
                >
                  {code}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setSheetOpen(true)}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-gold-100 hover:bg-gold-200 text-navy-950 border border-gold-500/50 text-xs font-extrabold transition-colors"
            >
              <FileImage className="w-4 h-4 text-gold-700" />
              <span>Official Rate Sheet</span>
            </button>
          </div>
        </div>

        {currency !== "PKR" && (
          <p className="text-center text-xs text-slate-500 mb-6 -mt-4">
            Showing indicative {currency} equivalents (1 {currency} ≈ PKR{" "}
            {CURRENCIES[currency].ratePerUnit}). Official developer billing is in PKR.
          </p>
        )}

        {/* Inventory Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7">
          {filteredPlots.map((plot) => {
            const isHeroPick = plot.id === "res-5m";
            return (
              <article
                key={plot.id}
                className={`bg-white rounded-3xl border flex flex-col justify-between overflow-hidden transition-all duration-300 hover:-translate-y-1 ${
                  isHeroPick
                    ? "border-gold-500 shadow-[0_18px_42px_-12px_rgba(212,175,55,0.32)] ring-1 ring-gold-500/35"
                    : plot.featured
                      ? "border-gold-400/75 shadow-luxury"
                      : "border-slate-200/80 shadow-sm hover:shadow-luxury hover:border-gold-400/60"
                }`}
              >
                <div className="p-6 space-y-5">
                  {/* Top Meta Row (Clean Hierarchy: Spotlight 5 Marla, Calm Metadata Elsewhere) */}
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={`px-3 py-1 rounded-full text-[11px] font-extrabold tracking-wide uppercase ${
                        isHeroPick
                          ? "bg-gradient-to-r from-[#D4AF37] to-[#E5C158] text-[#0B0D10] shadow-sm"
                          : plot.featured
                            ? "bg-gold-100 text-navy-950 border border-gold-400/60"
                            : "bg-slate-100 text-slate-700"
                      }`}
                    >
                      {plot.badge}
                    </span>
                    <span className="text-xs font-bold text-slate-600 bg-ivory-50 px-2.5 py-1 rounded-lg">
                      {plot.size}
                    </span>
                  </div>

                  {/* Title & Sublocation */}
                  <div>
                    <h3 className="text-xl font-extrabold text-navy-950 leading-snug">
                      {plot.title}
                    </h3>
                    <p className="text-xs text-slate-500 mt-1 font-medium">
                      {plot.subLocation} • {plot.planDuration}
                    </p>
                  </div>

                  {/* Obsidian Financial Breakdown Panel */}
                  <div className="bg-[#0B0D10] text-white rounded-2xl p-5 space-y-3 border border-gold-500/20">
                    <div className="flex items-baseline justify-between gap-2 border-b border-white/10 pb-3">
                      <div>
                        <span className="text-[10px] font-bold text-slate-400 uppercase tracking-widest block">
                          Total Price
                        </span>
                        <span className="text-[11px] text-gold-300/90 font-medium">
                          PKR {formatCompactPKR(plot.totalPrice)}
                        </span>
                      </div>
                      <span className="text-xl sm:text-2xl font-extrabold text-gold-400 tabular-nums">
                        {formatMoney(plot.totalPrice, currency)}
                      </span>
                    </div>

                    <div className="space-y-2 text-xs">
                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">Down Payment (Booking)</span>
                        <span className="font-bold text-emerald-400 tabular-nums">
                          {formatMoney(plot.downPayment, currency)}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">
                          {plot.quarterlyCount} Quarterly Installments
                        </span>
                        <span className="font-bold text-white tabular-nums">
                          {formatMoney(plot.quarterlyAmount, currency)}
                        </span>
                      </div>

                      <div className="flex justify-between items-center">
                        <span className="text-slate-300">
                          {plot.yearlyCount} Yearly Installments
                        </span>
                        <span className="font-bold text-gold-200 tabular-nums">
                          {formatMoney(plot.yearlyAmount, currency)}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Highlights */}
                  <ul className="space-y-2 text-xs text-slate-600">
                    {plot.highlights.map((hl) => (
                      <li key={hl} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" />
                        <span>{hl}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Card Footer Actions (Accessible Schedule Link with Micro-Label + Aria-Label!) */}
                <div className="p-5 bg-ivory-50 border-t border-ivory-200 flex items-center gap-2.5">
                  <a
                    href={getPlotWhatsAppLink(plot)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex-1 inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-[#0B0D10] hover:bg-navy-800 text-gold-300 font-bold text-xs sm:text-sm transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 text-emerald-400 shrink-0" />
                    <span>Book / Verify Plot</span>
                    <ArrowUpRight className="w-3.5 h-3.5 opacity-80 shrink-0" />
                  </a>

                  <a
                    href="#calculator"
                    onClick={() => handleSelectForCalculator(plot.id)}
                    aria-label={`View 2-Year Schedule for ${plot.title}`}
                    className="inline-flex items-center justify-center gap-1.5 py-3 px-3.5 rounded-xl bg-white hover:bg-gold-100 text-navy-950 border border-ivory-200 hover:border-gold-500/60 font-bold text-xs transition-colors shrink-0"
                  >
                    <Calculator className="w-3.5 h-3.5 text-gold-700 shrink-0" />
                    <span>Schedule</span>
                  </a>
                </div>
              </article>
            );
          })}
        </div>

        {/* High-Net-Worth Commercial / Corner Inventory Banner */}
        <div className="mt-14 rounded-3xl bg-gradient-to-r from-[#0B0D10] via-[#111419] to-[#0B0D10] text-white p-8 sm:p-10 border border-gold-500/35 shadow-luxury-dark flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <div className="inline-flex items-center gap-2 text-gold-400 text-xs font-bold uppercase tracking-widest">
              <Building2 className="w-4 h-4" />
              <span>Prime Corner, Park-Facing &amp; Pine Avenue Inventory</span>
            </div>
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white">
              Seeking a Trophy Plot on Pine Avenue or Main Edhi Road?
            </h3>
            <p className="text-slate-300 text-sm max-w-2xl">
              Speak directly with Managing Director{" "}
              <strong className="text-gold-300">{SITE_CONFIG.mdName}</strong> for
              corner plots, park-facing residential inventory, cash-rebate options, and
              priority Union Downtown commercial bookings.
            </p>
          </div>

          <a
            href={buildWhatsAppUrl(
              `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I want priority details on corner, park-facing, or Pine Avenue commercial plots in Union Town Lahore.`
            )}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] hover:brightness-110 text-[#0B0D10] font-extrabold text-sm shadow-gold-glow transition-all"
          >
            <MessageCircle className="w-4 h-4 fill-navy-950/15" />
            <span>Speak with Managing Director</span>
          </a>
        </div>
      </div>

      {/* Official Rate Sheet Lightbox Modal */}
      {sheetOpen && (
        <div
          className="fixed inset-0 z-50 bg-navy-950/90 backdrop-blur-md flex items-center justify-center p-4"
          onClick={() => setSheetOpen(false)}
        >
          <div
            className="relative max-w-3xl w-full bg-[#111419] rounded-3xl border border-gold-500/40 p-4 sm:p-6 shadow-luxury-dark max-h-[92vh] flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 pb-3 border-b border-white/10">
              <div>
                <h3 className="text-base sm:text-lg font-bold text-white">
                  Union Town Lahore — Official 2-Year Payment Plan
                </h3>
                <p className="text-xs text-gold-300">
                  LDA Approved • Verified by Tahir Brothers Estate &amp; Builders
                </p>
              </div>
              <button
                type="button"
                onClick={() => setSheetOpen(false)}
                className="p-2 rounded-xl bg-white/10 hover:bg-white/20 text-white"
                aria-label="Close rate sheet"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="overflow-auto my-4 rounded-2xl bg-black/30 flex justify-center">
              <img
                src="/images/union-town-payment-plan.webp"
                alt="Official Union Town Lahore 2-Year Payment Plan Rate Sheet"
                decoding="async"
                className="max-h-[68vh] w-auto object-contain rounded-xl"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-3 pt-2 border-t border-white/10">
              <a
                href="/images/union-town-payment-plan.jpg"
                download="Union-Town-Lahore-Official-Payment-Plan.jpg"
                className="px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/15 text-white text-xs font-bold"
              >
                Download Rate Sheet
              </a>
              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I viewed the official Union Town Lahore 2-Year Payment Plan on your website and want to book a plot.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 text-xs font-extrabold"
              >
                <MessageCircle className="w-4 h-4" />
                <span>Inquire on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
