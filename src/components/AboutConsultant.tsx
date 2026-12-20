"use client";

import React from "react";
import {
  Award,
  Phone,
  MessageCircle,
  MapPin,
  CheckCircle2,
  Globe,
  ShieldCheck,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

export default function AboutConsultant() {
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I would like to schedule a direct consultation / site visit for Union Town Lahore.`
  );

  const pillars = [
    {
      title: "Verified Legal Files",
      sub: "Direct cross-check with Union Developers records before payment.",
    },
    {
      title: "Zero Hidden Commissions",
      sub: "Transparent official rates and crystal-clear payment schedules.",
    },
    {
      title: "Dedicated Overseas Desk",
      sub: "Live video site tours & remote booking support for UK, UAE, USA & KSA.",
    },
    {
      title: "Plot-to-Key Handover",
      sub: "From plot allotment to turnkey luxury house or commercial plaza build.",
    },
  ];

  return (
    <section
      id="director"
      className="py-20 lg:py-24 bg-ivory-50 relative border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left: Executive Portrait Card */}
          <div className="lg:col-span-5">
            <div className="rounded-3xl bg-navy-950 text-white border border-gold-500/35 overflow-hidden shadow-luxury-dark">
              {/* Gold-Framed Executive Portrait */}
              <div className="relative aspect-[4/4.3] bg-navy-900 overflow-hidden">
                <img
                  src="/images/hafiz-ahmad-raza.webp"
                  alt={`${SITE_CONFIG.mdName} — ${SITE_CONFIG.mdTitle}, ${SITE_CONFIG.brandName}`}
                  width={640}
                  height={709}
                  loading="lazy"
                  decoding="async"
                  className="w-full h-full object-cover object-top"
                />
                <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-navy-950 via-navy-950/70 to-transparent" />

                <div className="absolute top-4 left-4 inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-navy-950/85 border border-gold-500/45 backdrop-blur-md text-[11px] font-bold text-gold-300">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-400" />
                  <span>Verified Executive Desk</span>
                </div>

                <div className="absolute bottom-4 left-6 right-6">
                  <span className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-gold-400 block">
                    {SITE_CONFIG.mdTitle}
                  </span>
                  <h3 className="font-serif text-2xl sm:text-3xl font-bold text-white leading-tight">
                    {SITE_CONFIG.mdName}
                  </h3>
                  <p className="text-xs text-slate-300 mt-0.5">
                    {SITE_CONFIG.brandName}
                  </p>
                </div>
              </div>

              {/* Contact Info Strip */}
              <div className="p-6 space-y-4">
                <div className="space-y-3 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 block">Office Location:</span>
                      <span className="font-bold text-white">
                        {SITE_CONFIG.officeAddressShort}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-emerald-400 shrink-0" />
                    <div>
                      <span className="text-slate-400 block">Direct Call &amp; WhatsApp:</span>
                      <a
                        href={`tel:${SITE_CONFIG.phoneRaw}`}
                        className="font-bold text-gold-300 text-sm tabular-nums hover:underline"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-3 pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs transition-colors shadow-md"
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={`tel:${SITE_CONFIG.phoneRaw}`}
                    className="inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-extrabold text-xs transition-colors shadow-md"
                  >
                    <Phone className="w-3.5 h-3.5" />
                    <span>Call Direct</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Advisory Leadership & Trust Pillars */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-navy-900 text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
              <Award className="w-4 h-4 text-gold-400" />
              <span>Leadership &amp; Client Trust</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950 leading-tight">
              Invest with Confidence Under{" "}
              <span className="text-gold-700">{SITE_CONFIG.mdName}</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed">
              In Lahore&apos;s high-value property market, choosing the right advisor
              matters as much as choosing the right plot.{" "}
              <strong className="text-navy-950">{SITE_CONFIG.brandName}</strong>{" "}
              specializes exclusively in{" "}
              <strong className="text-navy-950">Union Town Lahore</strong> — guiding
              families, commercial investors, and Overseas Pakistanis with factual block
              analysis, direct Union Developers bookings, and full construction support.
            </p>

            {/* 4 Pillars Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              {pillars.map((pt) => (
                <div
                  key={pt.title}
                  className="p-5 rounded-2xl bg-white border border-ivory-200 hover:border-gold-400 shadow-sm transition-colors space-y-1.5"
                >
                  <div className="flex items-center gap-2 text-navy-950 font-extrabold text-sm">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>{pt.title}</span>
                  </div>
                  <p className="text-xs text-slate-600 leading-relaxed pl-6">
                    {pt.sub}
                  </p>
                </div>
              ))}
            </div>

            {/* Overseas Desk Highlight Strip */}
            <div className="p-5 rounded-2xl bg-navy-950 text-white border border-gold-500/35 flex flex-col sm:flex-row items-center justify-between gap-4 shadow-lg">
              <div className="flex items-start gap-3 text-center sm:text-left">
                <Globe className="w-5 h-5 text-gold-400 shrink-0 mt-0.5 hidden sm:block" />
                <div>
                  <span className="text-sm font-extrabold text-gold-300 block">
                    Overseas Pakistani VIP Site-Visit Service
                  </span>
                  <span className="text-xs text-slate-300">
                    Can&apos;t visit Lahore in person? Book a live WhatsApp video walk of
                    Blocks A–E &amp; Pine Avenue directly with Hafiz Ahmad Raza.
                  </span>
                </div>
              </div>

              <a
                href={buildWhatsAppUrl(
                  `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I am an Overseas Pakistani interested in Union Town Lahore and would like a live WhatsApp video tour & consultation.`
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-5 py-3 rounded-xl bg-gold-500 hover:bg-gold-400 text-navy-950 font-extrabold text-xs transition-colors"
              >
                Book Video Tour
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
