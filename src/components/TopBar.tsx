"use client";

import React from "react";
import { MapPin, Clock, Phone, ShieldCheck, Globe } from "lucide-react";
import { SITE_CONFIG } from "@/data/unionTownData";

export default function TopBar() {
  return (
    <div className="bg-[#0B0D10] text-slate-300 text-[11px] sm:text-xs py-2 px-3 sm:px-4 border-b border-gold-500/20">
      <div className="max-w-7xl mx-auto flex items-center justify-between gap-2">
        {/* Left: Official Authority & Location */}
        <div className="flex items-center gap-x-5 min-w-0">
          <div className="inline-flex items-center gap-1.5 text-emerald-400 font-semibold truncate">
            <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
            <span className="truncate">LDA Approved • Union Town Lahore</span>
          </div>

          <div className="hidden md:inline-flex items-center gap-1.5 text-slate-300 shrink-0">
            <MapPin className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span>Main Abdul Sattar Edhi Road &amp; Pine Avenue</span>
          </div>

          <div className="hidden xl:inline-flex items-center gap-1.5 text-slate-400 shrink-0">
            <Clock className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span>{SITE_CONFIG.officeHours}</span>
          </div>
        </div>

        {/* Right: Overseas Desk & Direct Call */}
        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden lg:inline-flex items-center gap-1.5 text-gold-300 font-medium">
            <Globe className="w-3.5 h-3.5 text-gold-400 shrink-0" />
            <span>Overseas Desk: UK • UAE • USA • KSA</span>
          </span>

          <a
            href={`tel:${SITE_CONFIG.phoneRaw}`}
            className="inline-flex items-center gap-1.5 font-semibold text-gold-200 hover:text-gold-400 transition-colors bg-navy-900 px-2.5 sm:px-3 py-1 rounded-full border border-gold-500/30"
          >
            <Phone className="w-3 h-3 text-gold-400 shrink-0" />
            <span className="tabular-nums tracking-wide whitespace-nowrap">
              {SITE_CONFIG.phoneDisplay}
            </span>
          </a>
        </div>
      </div>
    </div>
  );
}
