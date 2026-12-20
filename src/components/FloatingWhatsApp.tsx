"use client";

import React from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

export default function FloatingWhatsApp() {
  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I want official details for Union Town Lahore plots & construction services.`
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE_CONFIG.mdName} on WhatsApp`}
      className="fixed bottom-5 right-5 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-navy-950 hover:bg-navy-900 text-white font-bold text-xs shadow-luxury-dark border border-gold-500/50 hover:border-gold-400 hover:scale-105 transition-all duration-300 group"
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
      </span>
      <MessageCircle className="w-5 h-5 text-emerald-400 fill-emerald-400/20 group-hover:rotate-12 transition-transform" />
      <span className="hidden sm:inline text-gold-200">
        {SITE_CONFIG.mdName} • <span className="text-white tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
      </span>
      <span className="sm:hidden text-gold-200">WhatsApp</span>
    </a>
  );
}
