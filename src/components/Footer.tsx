"use client";

import React from "react";
import { ShieldCheck, MapPin, Phone, Clock, MessageCircle, ExternalLink } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

export default function Footer() {
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I am visiting the Tahir Brothers Estate & Builders website and want information on Union Town Lahore.`
  );

  return (
    <footer className="bg-[#0B0D10] text-slate-400 text-sm border-t border-gold-500/20">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand Identity */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/images/tahir-logo-light.png"
                alt="Tahir Brothers Estate & Builders Logo"
                width={52}
                height={52}
                loading="lazy"
                className="w-12 h-12 object-contain shrink-0"
              />
              <div>
                <span className="text-lg font-extrabold text-white uppercase tracking-tight block leading-none">
                  TAHIR <span className="text-gold-400">BROTHERS</span>
                </span>
                <span className="text-[11px] font-bold text-gold-300 tracking-[0.2em] uppercase block mt-1">
                  Estate &amp; Builders
                </span>
              </div>
            </div>

            <p className="text-xs font-bold text-gold-300 leading-relaxed">
              Exclusive Union Town Lahore Real Estate Advisory &amp; Turnkey
              Construction
            </p>

            <p className="text-xs text-slate-400 leading-relaxed">
              Led by Managing Director{" "}
              <strong className="text-slate-200">{SITE_CONFIG.mdName}</strong> —
              providing verified LDA-approved residential &amp; Union Downtown
              commercial bookings on Main Abdul Sattar Edhi Road &amp; Pine Avenue.
            </p>
          </div>

          {/* Column 2: Quick Navigation */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-widest border-b border-white/10 pb-2.5">
              Explore Portal
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#plots" className="hover:text-gold-400 transition-colors">
                  Union Town 2-Year Payment Plans
                </a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-gold-400 transition-colors">
                  Cashflow &amp; Schedule Planner
                </a>
              </li>
              <li>
                <a href="#master-plan" className="hover:text-gold-400 transition-colors">
                  Official CAD Master Plan
                </a>
              </li>
              <li>
                <a href="#videos" className="hover:text-gold-400 transition-colors">
                  Drone Development Videos
                </a>
              </li>
              <li>
                <a href="#construction" className="hover:text-gold-400 transition-colors">
                  House &amp; Plaza Construction
                </a>
              </li>
              <li>
                <a href="#director" className="hover:text-gold-400 transition-colors">
                  Managing Director Desk
                </a>
              </li>
            </ul>
          </div>

          {/* Column 3: Official Plot Tiers */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-widest border-b border-white/10 pb-2.5">
              Union Town Inventory
            </h3>
            <ul className="space-y-2.5 text-xs">
              <li className="flex justify-between text-slate-300">
                <span>3 Marla Residential</span>
                <span className="text-gold-300 font-bold tabular-nums">84.95 Lac</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>5 Marla Residential</span>
                <span className="text-gold-400 font-bold tabular-nums">1.25 Crore</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>10 Marla Residential</span>
                <span className="text-gold-300 font-bold tabular-nums">2.60 Crore</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>1 Kanal Residential</span>
                <span className="text-gold-300 font-bold tabular-nums">4.70 Crore</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>2.66M Commercial</span>
                <span className="text-emerald-400 font-bold tabular-nums">2.50 – 2.70 Cr</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>Downtown Commercial</span>
                <span className="text-gold-400 font-bold tabular-nums">4.50 – 21.5 Cr</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Direct Office */}
          <div className="space-y-3">
            <h3 className="text-xs font-extrabold text-white uppercase tracking-widest border-b border-white/10 pb-2.5">
              Office &amp; Direct Line
            </h3>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-gold-400 shrink-0 mt-0.5" />
                <span>{SITE_CONFIG.officeAddressShort}</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-gold-400 shrink-0" />
                <span>{SITE_CONFIG.officeHours}</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[11px]">
                  Managing Director Direct Line:
                </span>
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="font-bold text-gold-300 text-sm hover:text-gold-200 tabular-nums"
                >
                  {SITE_CONFIG.phoneDisplay}
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-md transition-colors"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>WhatsApp {SITE_CONFIG.mdName}</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Copyright, Verification & Developer Credit Bar */}
        <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-center justify-between text-xs text-slate-400 gap-4">
          <p className="text-center md:text-left">
            © 2026 {SITE_CONFIG.brandName}. All rights reserved.
          </p>

          <p className="flex items-center gap-1.5 text-slate-400">
            <ShieldCheck className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>Union Town Lahore • LDA Approved Urban Development</span>
          </p>

          <p className="text-slate-400">
            Designed &amp; Engineered by{" "}
            <a
              href="https://musaddaq.tech"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-bold text-gold-400 hover:text-gold-300 underline decoration-gold-500/40 underline-offset-4 transition-colors"
            >
              <span>musaddaq.tech</span>
              <ExternalLink className="w-3 h-3" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
