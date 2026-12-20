"use client";

import React from "react";
import {
  MapPin,
  ShieldCheck,
  Award,
  Navigation,
  FileCheck2,
  ExternalLink,
  MessageCircle,
} from "lucide-react";
import {
  LOCATION_DISTANCES,
  SAFE_BOOKING_STEPS,
  SITE_CONFIG,
  buildWhatsAppUrl,
} from "@/data/unionTownData";

export default function LocationAndProcess() {
  return (
    <section
      id="location"
      className="scroll-mt-24 py-20 lg:py-24 bg-white relative border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
        {/* Part 1: Prime Location & Styled Dark-Gold Embedded Google Map */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          {/* Left: Connectivity Highlights */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B0D10] text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
                <MapPin className="w-4 h-4 text-gold-400" />
                <span>Prime Urban Connectivity</span>
              </div>
              <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950 leading-tight">
                Direct Location in Union Town Lahore
              </h2>
              <p className="text-sm text-slate-600 leading-relaxed">
                Positioned at the intersection of{" "}
                <strong className="text-navy-950">Main Abdul Sattar Edhi Road</strong>{" "}
                and <strong className="text-navy-950">150-ft Pine Avenue</strong> —
                surrounded by fully populated top-tier societies with zero barren
                commute.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-3">
              {LOCATION_DISTANCES.map((loc) => (
                <div
                  key={loc.place}
                  className="flex items-center gap-3.5 p-3.5 rounded-2xl bg-ivory-50 border border-ivory-200 hover:border-gold-400 transition-colors"
                >
                  <div className="px-3 py-1.5 rounded-xl bg-[#0B0D10] text-gold-400 font-extrabold text-xs shrink-0 tabular-nums min-w-[68px] text-center">
                    {loc.time}
                  </div>
                  <div className="min-w-0">
                    <div className="text-xs sm:text-sm font-bold text-navy-950 leading-snug">
                      {loc.place}
                    </div>
                    <div className="text-[11px] text-slate-500">{loc.note}</div>
                  </div>
                </div>
              ))}
            </div>

            <a
              href={SITE_CONFIG.googleMapsDirectUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-5 py-3 rounded-xl bg-[#0B0D10] hover:bg-navy-800 text-gold-300 text-xs font-extrabold uppercase tracking-wider shadow-md transition-colors"
            >
              <Navigation className="w-4 h-4 text-gold-400" />
              <span>Open in Google Maps</span>
              <ExternalLink className="w-3.5 h-3.5" />
            </a>
          </div>

          {/* Right: Dark-Gold Styled Live Google Map Frame */}
          <div className="lg:col-span-7">
            <div className="rounded-3xl overflow-hidden border border-gold-500/45 shadow-luxury-dark bg-[#0B0D10]">
              <div className="px-4 sm:px-5 py-3.5 bg-[#0B0D10] text-white flex items-center justify-between gap-3 border-b border-gold-500/25">
                <div className="flex items-center gap-2 min-w-0">
                  <MapPin className="w-4 h-4 text-gold-400 shrink-0" />
                  <span className="text-xs sm:text-sm font-bold truncate">
                    {SITE_CONFIG.officeAddressShort}
                  </span>
                </div>
                <a
                  href={SITE_CONFIG.googleMapsDirectUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-[11px] font-bold text-gold-300 hover:text-gold-200 bg-gold-500/15 border border-gold-500/35 px-2.5 py-1 rounded-full shrink-0 transition-colors"
                >
                  <span>Google Maps</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>

              <div className="relative w-full h-[380px] sm:h-[460px] bg-[#111419]">
                <iframe
                  src={SITE_CONFIG.googleMapsEmbedUrl}
                  title="Tahir Brothers Office & Union Town Lahore Location Map"
                  className="w-full h-full border-0 brightness-[0.93] contrast-[1.06] saturate-[0.92]"
                  allowFullScreen
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                />
              </div>
            </div>
          </div>
        </div>

        {/* Part 2: 4-Step Safe Booking Process & Official LDA Verification Reference */}
        <div className="rounded-3xl bg-[#0B0D10] text-white p-7 sm:p-10 lg:p-12 border border-gold-500/30 shadow-luxury-dark space-y-10 relative overflow-hidden">
          <div className="hidden md:block absolute inset-0 bg-arch-grid opacity-30 pointer-events-none" />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-end justify-between gap-6">
            <div className="space-y-2 max-w-2xl">
              <div className="inline-flex items-center gap-2 text-emerald-400 text-xs font-extrabold uppercase tracking-widest">
                <ShieldCheck className="w-4 h-4" />
                <span>100% Fraud-Free Investment Protocol</span>
              </div>
              <h3 className="font-serif text-3xl sm:text-4xl font-bold text-white">
                How We Guarantee Safe Booking &amp; Transfer
              </h3>
              <p className="text-sm text-slate-300">
                Whether you live in Lahore or abroad in the UK, UAE, USA, or Saudi
                Arabia, every transaction follows strict transparent documentation.
              </p>
            </div>

            <a
              href={buildWhatsAppUrl(
                `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! Please explain the official booking & Pay Order procedure for Union Town Lahore.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="shrink-0 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-xl bg-gradient-to-r from-[#D4AF37] via-[#E5C158] to-[#D4AF37] hover:brightness-110 text-[#0B0D10] font-extrabold text-xs sm:text-sm shadow-gold-glow transition-all"
            >
              <MessageCircle className="w-4 h-4" />
              <span>Verify Booking Process</span>
            </a>
          </div>

          {/* 4 Steps Grid */}
          <div className="relative z-10 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SAFE_BOOKING_STEPS.map((s) => (
              <div
                key={s.step}
                className="rounded-2xl bg-[#111419] border border-white/10 hover:border-gold-500/40 p-5 space-y-3 transition-colors"
              >
                <div className="flex items-center justify-between">
                  <span className="font-serif text-3xl font-bold text-gold-400">
                    {s.step}
                  </span>
                  <FileCheck2 className="w-5 h-5 text-emerald-400/80" />
                </div>
                <h4 className="text-base font-extrabold text-white">{s.title}</h4>
                <p className="text-xs text-slate-300 leading-relaxed">{s.desc}</p>
              </div>
            ))}
          </div>

          {/* Official LDA Scheme Verification & Sales Authorization Banner */}
          <div className="relative z-10 rounded-2xl bg-[#111419] border border-gold-500/35 p-6 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-2xl bg-gold-500/15 border border-gold-400/40 flex items-center justify-center text-gold-400 shrink-0">
                <Award className="w-6 h-6" />
              </div>
              <div className="space-y-1.5">
                <span className="text-[11px] font-extrabold uppercase tracking-widest text-gold-400 block">
                  Official LDA Approval &amp; Sales Verification
                </span>
                <h4 className="text-base sm:text-lg font-bold text-white">
                  {SITE_CONFIG.ldaVerificationNote}
                </h4>
                <p className="text-xs text-slate-300 max-w-2xl leading-relaxed">
                  All plot bookings, allotment letters, and biometric transfers are
                  verified on-site at Union Town Lahore management offices with direct
                  Pay Orders in favor of Union Developers.
                </p>
              </div>
            </div>

            {SITE_CONFIG.certificateReady && SITE_CONFIG.certificateImageUrl ? (
              <a
                href={SITE_CONFIG.certificateImageUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-bold"
              >
                View Official Certificate
              </a>
            ) : (
              <a
                href={SITE_CONFIG.ldaVerificationUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 inline-flex items-center gap-2 px-4 py-3 rounded-xl bg-emerald-950/75 hover:bg-emerald-900/80 border border-emerald-500/45 text-emerald-300 text-xs font-bold transition-colors"
              >
                <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                <span>Verify on LDA Portal</span>
                <ExternalLink className="w-3.5 h-3.5 shrink-0" />
              </a>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
