"use client";

import React, { useState, useMemo, useEffect } from "react";
import {
  Calculator,
  MessageCircle,
  CheckCircle2,
  CalendarDays,
  Globe,
} from "lucide-react";
import {
  UNION_TOWN_PLOTS,
  CURRENCIES,
  CurrencyCode,
  SITE_CONFIG,
  formatMoney,
  formatCompactPKR,
  buildWhatsAppUrl,
} from "@/data/unionTownData";

export default function InstallmentCalculator() {
  const [selectedId, setSelectedId] = useState<string>("res-5m");
  const [currency, setCurrency] = useState<CurrencyCode>("PKR");

  useEffect(() => {
    const onSelectPlot = (ev: Event) => {
      const customEv = ev as CustomEvent<string>;
      if (customEv.detail) {
        setSelectedId(customEv.detail);
      }
    };
    window.addEventListener("select-union-town-plot", onSelectPlot);
    return () => window.removeEventListener("select-union-town-plot", onSelectPlot);
  }, []);

  const selectedPlot = useMemo(
    () =>
      UNION_TOWN_PLOTS.find((p) => p.id === selectedId) ?? UNION_TOWN_PLOTS[1],
    [selectedId]
  );

  // Build exact official milestone timeline (all 13 plans verified exact)
  const milestones = useMemo(() => {
    const items: { stage: string; timing: string; amount: number; type: "down" | "quarterly" | "yearly" }[] = [
      {
        stage: "Down Payment (Booking)",
        timing: "At Booking",
        amount: selectedPlot.downPayment,
        type: "down",
      },
    ];

    if (selectedPlot.quarterlyCount === 6) {
      items.push(
        { stage: "1st Quarterly Installment", timing: "Month 3", amount: selectedPlot.quarterlyAmount, type: "quarterly" },
        { stage: "2nd Quarterly Installment", timing: "Month 6", amount: selectedPlot.quarterlyAmount, type: "quarterly" },
        { stage: "3rd Quarterly Installment", timing: "Month 9", amount: selectedPlot.quarterlyAmount, type: "quarterly" },
        { stage: "1st Yearly Installment", timing: "Month 12", amount: selectedPlot.yearlyAmount, type: "yearly" },
        { stage: "4th Quarterly Installment", timing: "Month 15", amount: selectedPlot.quarterlyAmount, type: "quarterly" },
        { stage: "5th Quarterly Installment", timing: "Month 18", amount: selectedPlot.quarterlyAmount, type: "quarterly" },
        { stage: "6th Quarterly Installment", timing: "Month 21", amount: selectedPlot.quarterlyAmount, type: "quarterly" },
        { stage: "2nd Yearly Installment", timing: "Month 24", amount: selectedPlot.yearlyAmount, type: "yearly" }
      );
    } else {
      items.push(
        { stage: "Quarterly Installments 1 – 4", timing: "Year 1 (Every 3 Months)", amount: selectedPlot.quarterlyAmount * 4, type: "quarterly" },
        { stage: "1st Yearly Installment", timing: "End of Year 1", amount: selectedPlot.yearlyAmount, type: "yearly" },
        { stage: "Quarterly Installments 5 – 8", timing: "Year 2 (Every 3 Months)", amount: selectedPlot.quarterlyAmount * 4, type: "quarterly" },
        { stage: "2nd Yearly Installment", timing: "End of Year 2", amount: selectedPlot.yearlyAmount, type: "yearly" }
      );
    }

    return items;
  }, [selectedPlot]);

  const remainingAfterDown = selectedPlot.totalPrice - selectedPlot.downPayment;
  const downPaymentPct = Math.round(
    (selectedPlot.downPayment / selectedPlot.totalPrice) * 100
  );

  const whatsappScheduleLink = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib!\n` +
      `Please lock and share the official booking form for this Union Town Lahore 2-Year Payment Schedule:\n` +
      `• Plot: ${selectedPlot.title}\n` +
      `• Location: ${selectedPlot.subLocation}\n` +
      `• Total Price: ${formatMoney(selectedPlot.totalPrice, "PKR")} (${formatCompactPKR(selectedPlot.totalPrice)})\n` +
      `• Down Payment: ${formatMoney(selectedPlot.downPayment, "PKR")}\n` +
      `• ${selectedPlot.quarterlyCount} Quarterly Installments: ${formatMoney(selectedPlot.quarterlyAmount, "PKR")} each\n` +
      `• ${selectedPlot.yearlyCount} Yearly Installments: ${formatMoney(selectedPlot.yearlyAmount, "PKR")} each\n` +
      `Please guide me on the Pay Order & file verification steps.`
  );

  return (
    <section
      id="calculator"
      className="scroll-mt-24 py-20 lg:py-24 bg-[#0B0D10] text-white relative border-b border-gold-500/20 overflow-hidden"
    >
      <div className="hidden md:block absolute inset-0 bg-arch-grid opacity-35 pointer-events-none" />
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div className="space-y-3 max-w-2xl">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/40 text-gold-300 text-xs font-bold tracking-wider uppercase">
              <Calculator className="w-4 h-4 text-gold-400" />
              <span>Interactive Cashflow Planner</span>
            </div>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white leading-tight">
              Official 2-Year Payment Schedule Planner
            </h2>
            <p className="text-slate-300 text-sm sm:text-base">
              Select any Residential or Union Downtown Commercial plot to inspect the
              exact official down payment, quarterly installments, and yearly cashflow
              schedule.
            </p>
          </div>

          {/* Currency Selector */}
          <div className="flex items-center gap-1.5 bg-[#111419] p-1.5 rounded-xl border border-gold-500/25 self-start lg:self-auto">
            <Globe className="w-4 h-4 text-gold-400 ml-1.5 mr-0.5" />
            {(Object.keys(CURRENCIES) as CurrencyCode[]).map((code) => (
              <button
                key={code}
                type="button"
                onClick={() => setCurrency(code)}
                className={`px-3 py-1.5 rounded-lg text-xs font-extrabold transition-all ${
                  currency === code
                    ? "bg-gold-500 text-navy-950 shadow"
                    : "text-slate-300 hover:bg-white/5"
                }`}
              >
                {code}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left: Plot Selector List */}
          <div className="lg:col-span-5 bg-[#111419] border border-white/10 rounded-3xl p-5 sm:p-6 space-y-5">
            <div className="flex items-center justify-between">
              <span className="text-xs font-extrabold text-gold-400 uppercase tracking-widest">
                1. Choose Your Plot Category
              </span>
              <span className="text-[11px] text-slate-400">13 Official Plans</span>
            </div>

            <div className="space-y-2 max-h-[500px] overflow-y-auto pr-1">
              {UNION_TOWN_PLOTS.map((plot) => {
                const isActive = plot.id === selectedPlot.id;
                return (
                  <button
                    key={plot.id}
                    type="button"
                    onClick={() => setSelectedId(plot.id)}
                    className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-3 ${
                      isActive
                        ? "bg-gradient-to-r from-gold-500/20 to-[#181e28] border-gold-400 text-white shadow-lg"
                        : "bg-[#0B0D10]/80 border-white/10 text-slate-300 hover:border-gold-500/40 hover:bg-[#0B0D10]"
                    }`}
                  >
                    <div className="min-w-0">
                      <span className="text-sm font-bold block truncate">
                        {plot.title}
                      </span>
                      <span className="text-[11px] text-slate-400 block truncate">
                        {plot.subLocation}
                      </span>
                    </div>

                    <div className="text-right shrink-0 flex items-center gap-2">
                      <div>
                        <span className="text-xs font-extrabold text-gold-300 tabular-nums block">
                          PKR {formatCompactPKR(plot.totalPrice)}
                        </span>
                        <span className="text-[10px] text-slate-400">
                          {plot.quarterlyCount}Q + {plot.yearlyCount}Y
                        </span>
                      </div>
                      {isActive && (
                        <CheckCircle2 className="w-4 h-4 text-gold-400 shrink-0" />
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Right: Live Cashflow Breakdown & Milestone Table */}
          <div className="lg:col-span-7 bg-gradient-to-br from-[#111419] via-[#111419] to-[#151c27] border border-gold-500/35 rounded-3xl p-6 sm:p-8 shadow-luxury-dark space-y-6">
            {/* Selected Plot Summary Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/10 pb-5">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-widest text-gold-400">
                  Official Union Town Schedule
                </span>
                <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white mt-1">
                  {selectedPlot.title}
                </h3>
                <p className="text-xs text-slate-300 mt-0.5">
                  {selectedPlot.subLocation}
                </p>
              </div>
              <div className="sm:text-right bg-[#0B0D10] px-4 py-3 rounded-2xl border border-gold-500/30 shrink-0">
                <span className="text-[10px] uppercase tracking-wider text-slate-400 block">
                  Total Plot Value
                </span>
                <span className="text-xl sm:text-2xl font-extrabold text-gold-400 tabular-nums">
                  {formatMoney(selectedPlot.totalPrice, currency)}
                </span>
                <span className="text-[11px] text-slate-400 block">
                  (PKR {formatCompactPKR(selectedPlot.totalPrice)})
                </span>
              </div>
            </div>

            {/* 3 Highlight Metrics */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3.5">
              <div className="rounded-2xl bg-emerald-950/50 border border-emerald-500/35 p-4">
                <span className="text-[11px] text-emerald-300 font-semibold block">
                  Down Payment ({downPaymentPct}%)
                </span>
                <span className="text-lg font-extrabold text-emerald-400 tabular-nums mt-1 block">
                  {formatMoney(selectedPlot.downPayment, currency)}
                </span>
              </div>

              <div className="rounded-2xl bg-[#0B0D10] border border-white/10 p-4">
                <span className="text-[11px] text-slate-300 font-semibold block">
                  Per Quarter ({selectedPlot.quarterlyCount}x)
                </span>
                <span className="text-lg font-extrabold text-white tabular-nums mt-1 block">
                  {formatMoney(selectedPlot.quarterlyAmount, currency)}
                </span>
              </div>

              <div className="rounded-2xl bg-gold-500/10 border border-gold-500/35 p-4">
                <span className="text-[11px] text-gold-300 font-semibold block">
                  Yearly Installment ({selectedPlot.yearlyCount}x)
                </span>
                <span className="text-lg font-extrabold text-gold-300 tabular-nums mt-1 block">
                  {formatMoney(selectedPlot.yearlyAmount, currency)}
                </span>
              </div>
            </div>

            {/* Milestone Timeline */}
            <div className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                <span className="inline-flex items-center gap-1.5 font-bold text-slate-200 uppercase tracking-wider">
                  <CalendarDays className="w-4 h-4 text-gold-400" />
                  2-Year Cashflow Breakdown
                </span>
                <span className="text-slate-400 tabular-nums">
                  Balance after booking: {formatMoney(remainingAfterDown, currency)}
                </span>
              </div>

              <div className="rounded-2xl border border-white/10 overflow-hidden divide-y divide-white/10 bg-[#0B0D10]/70">
                {milestones.map((m) => (
                  <div
                    key={m.stage}
                    className={`px-4 py-2.5 flex items-center justify-between gap-4 text-xs sm:text-sm ${
                      m.type === "down"
                        ? "bg-emerald-950/35"
                        : m.type === "yearly"
                          ? "bg-gold-500/10"
                          : ""
                    }`}
                  >
                    <div>
                      <span className="font-semibold text-white">{m.stage}</span>
                      <span className="text-[11px] text-slate-400 ml-2">
                        ({m.timing})
                      </span>
                    </div>
                    <span
                      className={`font-bold tabular-nums shrink-0 ${
                        m.type === "down"
                          ? "text-emerald-400"
                          : m.type === "yearly"
                            ? "text-gold-300"
                            : "text-slate-200"
                      }`}
                    >
                      {formatMoney(m.amount, currency)}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* WhatsApp Lock CTA */}
            <div className="pt-1">
              <a
                href={whatsappScheduleLink}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] hover:brightness-110 text-[#0B0D10] font-extrabold text-sm shadow-gold-glow transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-navy-950/15" />
                <span>Send This Schedule to {SITE_CONFIG.mdName} on WhatsApp</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
