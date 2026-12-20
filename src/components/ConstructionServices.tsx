"use client";

import React from "react";
import {
  Hammer,
  Paintbrush,
  Ruler,
  Building2,
  ShieldCheck,
  MessageCircle,
  ArrowRight,
  CheckCircle2,
} from "lucide-react";
import {
  CONSTRUCTION_SERVICES,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/unionTownData";

const ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  grey: Hammer,
  turnkey: Paintbrush,
  design: Ruler,
  commercial: Building2,
};

export default function ConstructionServices() {
  const getQuoteUrl = (serviceTitle: string) =>
    buildWhatsAppUrl(
      `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I would like a construction BOQ / cost estimate for "${serviceTitle}" in Union Town Lahore.`
    );

  return (
    <section
      id="construction"
      className="scroll-mt-24 py-20 lg:py-24 bg-[#0B0D10] text-white relative border-b border-gold-500/20 overflow-hidden"
    >
      <div className="hidden md:block absolute inset-0 bg-arch-grid opacity-35 pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/15 border border-gold-500/40 text-gold-300 text-xs font-bold tracking-wider uppercase">
            <Hammer className="w-4 h-4 text-gold-400" />
            <span>Tahir Brothers Builders Division</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-white">
            Turnkey House &amp; Commercial Plaza Construction
          </h2>
          <p className="text-slate-300 text-sm sm:text-base leading-relaxed">
            From plot allotment in Union Town Lahore to architectural key handover, our
            engineering division builds A+ Grey Structures, luxury homes, and Union
            Downtown commercial plazas with 100% material transparency.
          </p>
        </div>

        {/* 4-Card Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
          {CONSTRUCTION_SERVICES.map((service) => {
            const IconComp = ICONS[service.id] ?? Building2;
            return (
              <div
                key={service.id}
                className="rounded-3xl bg-[#111419] border border-white/10 hover:border-gold-500/45 p-6 sm:p-8 flex flex-col justify-between space-y-6 shadow-luxury-dark transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-3">
                    <div className="w-12 h-12 rounded-2xl bg-gold-500/15 border border-gold-500/35 flex items-center justify-center text-gold-400">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-extrabold text-gold-300 bg-gold-500/10 border border-gold-500/30 px-3.5 py-1.5 rounded-full">
                      {service.rate}
                    </span>
                  </div>

                  <div>
                    <h3 className="font-serif text-2xl font-bold text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-400 mt-1">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {service.desc}
                  </p>

                  <ul className="space-y-2 pt-1 text-xs text-slate-200">
                    {service.bullets.map((b) => (
                      <li key={b} className="flex items-start gap-2">
                        <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                        <span>{b}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/10 flex items-center justify-between gap-3 text-xs">
                  <span className="text-slate-400 inline-flex items-center gap-1.5">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    <span>Written BOQ &amp; Material Warranty</span>
                  </span>

                  <a
                    href={getQuoteUrl(service.title)}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-gold-400 hover:text-gold-300 font-extrabold"
                  >
                    <span>Get Estimate</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Construction Consultation Banner */}
        <div className="mt-14 rounded-3xl bg-gradient-to-r from-gold-600 via-gold-400 to-gold-500 p-8 sm:p-10 text-navy-950 shadow-gold-glow flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
              Planning to Build a 5 Marla, 10 Marla Home or Commercial Plaza?
            </h3>
            <p className="text-navy-900 font-medium text-sm max-w-2xl">
              Request a stage-wise Bill of Quantities (BOQ), material specification
              sheet, and complimentary elevation consultation directly with{" "}
              <strong>{SITE_CONFIG.mdName}</strong>.
            </p>
          </div>

          <a
            href={getQuoteUrl("5 Marla / 10 Marla House or Commercial Plaza Construction")}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center gap-2.5 px-7 py-4 rounded-xl bg-navy-950 hover:bg-navy-800 text-gold-300 font-extrabold text-sm shadow-xl transition-colors"
          >
            <MessageCircle className="w-4 h-4 text-emerald-400" />
            <span>Request Free BOQ on WhatsApp</span>
          </a>
        </div>
      </div>
    </section>
  );
}
