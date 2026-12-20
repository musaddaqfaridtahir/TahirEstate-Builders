"use client";

import React from "react";
import {
  ShieldCheck,
  MessageCircle,
  ArrowDownRight,
  MapPin,
  Building2,
  PlayCircle,
  CheckCircle2,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

export default function Hero() {
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I would like official pricing, block availability, and booking details for Union Town Lahore.`
  );

  const trustKpis = [
    {
      value: "LDA Approved",
      label: "100% Legal NOC",
      sub: "Verified Urban Land Title",
    },
    {
      value: "2-Year Plan",
      label: "Flexible Installments",
      sub: "Quarterly & Yearly Schedule",
    },
    {
      value: "150-ft Pine Ave",
      label: "Dual Road Access",
      sub: "& Main Abdul Sattar Edhi Rd",
    },
    {
      value: "Direct Pay Order",
      label: "Safe Transparent Deal",
      sub: "In Favor of Union Developers",
    },
  ];

  return (
    <section
      id="top"
      className="relative bg-navy-950 text-white overflow-hidden border-b border-gold-500/25"
    >
      {/* Fast Aerial Image on Mobile + Muted Looping Drone Video on Desktop */}
      <div className="absolute inset-0 z-0">
        <img
          src="/images/hero-bg.webp"
          alt="Union Town Lahore Aerial View"
          fetchPriority="high"
          className="w-full h-full object-cover opacity-35 md:opacity-30"
        />
        <video
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/hero-bg.webp"
          className="hidden md:block absolute inset-0 w-full h-full object-cover opacity-40"
        >
          <source src="/videos/union-town-hero-loop.mp4" type="video/mp4" />
        </video>

        {/* Luxury Multi-Stop Editorial Scrim */}
        <div className="absolute inset-0 bg-gradient-to-b from-navy-950/90 via-navy-950/75 to-navy-950" />
        <div className="absolute inset-0 bg-gradient-to-r from-navy-950/90 via-navy-950/45 to-navy-950/85" />
        <div className="hidden md:block absolute inset-0 bg-arch-grid opacity-45 pointer-events-none" />
      </div>

      {/* Subtle Ambient Gold Glow (Desktop Only for Smooth Mobile Scroll) */}
      <div className="hidden md:block absolute -top-32 left-1/2 -translate-x-1/2 w-[680px] h-[320px] bg-gold-500/10 rounded-full blur-[110px] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-10 pb-14 sm:pt-14 sm:pb-16 lg:pt-20 lg:pb-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          {/* Left Column: High-Authority Headline & Conversion CTAs */}
          <div className="lg:col-span-8 space-y-6 sm:space-y-7 text-center lg:text-left">
            {/* Authority Badge */}
            <div className="inline-flex items-center justify-center gap-2 px-3.5 sm:px-4 py-1.5 rounded-xl sm:rounded-full bg-navy-900/90 border border-gold-500/40 shadow-lg max-w-full">
              <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
              <span className="text-[10px] sm:text-xs font-bold tracking-[0.1em] sm:tracking-[0.14em] uppercase text-gold-300 leading-snug">
                LDA Approved • Union Town Lahore Advisory
              </span>
            </div>

            {/* Editorial Serif Display Headline */}
            <div className="space-y-3.5 sm:space-y-4">
              <h1 className="font-serif text-[32px] sm:text-5xl lg:text-[62px] font-bold text-white leading-[1.12] tracking-tight drop-shadow-xl">
                The Heart of Urban Lahore.{" "}
                <span className="text-gold-gradient block sm:inline mt-1 sm:mt-0">
                  Invest in Union Town.
                </span>
              </h1>

              <p className="text-sm sm:text-lg text-slate-200 max-w-2xl mx-auto lg:mx-0 leading-relaxed">
                Official sales &amp; construction consultancy by{" "}
                <strong className="text-white font-bold">
                  {SITE_CONFIG.brandName}
                </strong>
                . Explore{" "}
                <strong className="text-gold-300 font-semibold">
                  3, 5, 10 Marla &amp; 1 Kanal Residential
                </strong>{" "}
                and{" "}
                <strong className="text-gold-300 font-semibold">
                  Union Downtown Commercial
                </strong>{" "}
                plots on Main Abdul Sattar Edhi Road &amp; 150-ft Pine Avenue with
                official 2-Year Payment Plans.
              </p>
            </div>

            {/* Dual Luxury CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-center lg:justify-start gap-3 pt-1">
              <a
                href="#plots"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-xl bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:brightness-110 text-navy-950 font-extrabold text-sm tracking-wide shadow-gold-glow transition-all"
              >
                <span>View Official 2-Year Rates</span>
                <ArrowDownRight className="w-4 h-4 shrink-0" />
              </a>

              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 sm:py-4 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm border border-emerald-400/40 shadow-xl transition-all"
              >
                <MessageCircle className="w-4 h-4 fill-white/20 shrink-0" />
                <span>WhatsApp {SITE_CONFIG.mdName}</span>
              </a>

              <a
                href="#videos"
                className="inline-flex items-center justify-center gap-2 px-5 py-3.5 sm:py-4 rounded-xl bg-white/5 hover:bg-white/10 text-gold-200 font-semibold text-sm border border-white/15 transition-colors"
              >
                <PlayCircle className="w-4 h-4 text-gold-400 shrink-0" />
                <span>Site Drone Tour</span>
              </a>
            </div>

            {/* Location Proof Line */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-x-5 gap-y-2 text-xs text-slate-300 pt-1">
              <span className="inline-flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                Touching Wapda Town Ph-II &amp; Kadir Topbas Chowk
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Building2 className="w-3.5 h-3.5 text-gold-400 shrink-0" />
                Blocks A–F &amp; Overseas Block
              </span>
            </div>
          </div>

          {/* Right Column: Executive Direct Desk Card */}
          <div className="lg:col-span-4">
            <div className="rounded-3xl bg-navy-900/90 border border-gold-500/35 p-5 sm:p-6 shadow-luxury-dark space-y-5">
              <div className="flex items-center gap-3.5 sm:gap-4">
                <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl overflow-hidden border-2 border-gold-400/70 shrink-0 shadow-lg">
                  <img
                    src="/images/hafiz-ahmad-raza.webp"
                    alt={`${SITE_CONFIG.mdName} — ${SITE_CONFIG.mdTitle}`}
                    width={64}
                    height={64}
                    className="w-full h-full object-cover object-top"
                  />
                </div>
                <div className="min-w-0">
                  <span className="text-[10px] font-bold uppercase tracking-[0.18em] text-gold-400 block">
                    {SITE_CONFIG.mdTitle}
                  </span>
                  <h2 className="text-base sm:text-lg font-extrabold text-white leading-tight truncate">
                    {SITE_CONFIG.mdName}
                  </h2>
                  <p className="text-xs text-slate-300 mt-0.5 truncate">
                    Union Town Lahore Specialist
                  </p>
                </div>
              </div>

              <div className="h-px bg-gradient-to-r from-transparent via-gold-500/40 to-transparent" />

              <ul className="space-y-2.5 text-xs text-slate-200">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>
                    Verified Residential (84.95 Lac – 4.70 Cr) &amp; Commercial (2.50 Cr – 21.50 Cr)
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Live WhatsApp video site tour for Overseas Pakistanis</span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                  <span>Official CAD Master Plan &amp; direct Union Developers booking</span>
                </li>
              </ul>

              <div className="grid grid-cols-2 gap-2.5 pt-1">
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="py-2.5 px-3 rounded-xl bg-white/10 hover:bg-white/15 text-center text-xs font-bold text-white border border-white/15 transition-colors tabular-nums"
                >
                  Call Direct
                </a>
                <a
                  href="#master-plan"
                  className="py-2.5 px-3 rounded-xl bg-gold-500/15 hover:bg-gold-500/25 text-center text-xs font-bold text-gold-300 border border-gold-500/40 transition-colors"
                >
                  Master Plan
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom 4-Column Trust Strip */}
        <div className="mt-10 sm:mt-14 pt-6 sm:pt-8 border-t border-white/10">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {trustKpis.map((item) => (
              <div
                key={item.value}
                className="rounded-2xl bg-navy-900/80 border border-gold-500/20 hover:border-gold-400/50 p-3.5 sm:p-5 transition-colors"
              >
                <div className="text-base sm:text-2xl font-extrabold text-gold-400 tracking-tight leading-snug">
                  {item.value}
                </div>
                <div className="text-xs sm:text-sm font-bold text-white mt-1">
                  {item.label}
                </div>
                <div className="text-[11px] text-slate-400 mt-0.5 leading-snug">
                  {item.sub}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
