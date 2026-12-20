"use client";

import React, { useEffect, useState } from "react";
import { MessageCircle } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

export default function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const heroEl = document.getElementById("top");
    if (!heroEl || typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Show floating pill ONLY once the user has scrolled past the Hero section
        setVisible(!entry.isIntersecting);
      },
      { threshold: 0.1 }
    );

    observer.observe(heroEl);
    return () => observer.disconnect();
  }, []);

  const whatsappUrl = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I want official details for Union Town Lahore plots & construction services.`
  );

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with ${SITE_CONFIG.mdName} on WhatsApp`}
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      className={`fixed bottom-4 right-4 sm:bottom-5 sm:right-5 z-40 flex items-center gap-2 sm:gap-2.5 px-3.5 py-2.5 sm:px-4 sm:py-3 rounded-full bg-[#0B0D10]/95 hover:bg-[#111419] text-white font-bold text-xs shadow-luxury-dark border border-gold-500/50 hover:border-gold-400 transition-all duration-300 group ${
        visible
          ? "opacity-100 translate-y-0 pointer-events-auto"
          : "opacity-0 translate-y-4 pointer-events-none"
      }`}
    >
      <span className="relative flex h-2.5 w-2.5">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
        <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-400" />
      </span>
      <MessageCircle className="w-4 h-4 sm:w-5 sm:h-5 text-emerald-400 fill-emerald-400/20 group-hover:rotate-12 transition-transform" />
      <span className="hidden sm:inline text-gold-200">
        {SITE_CONFIG.mdName} •{" "}
        <span className="text-white tabular-nums">{SITE_CONFIG.phoneDisplay}</span>
      </span>
      <span className="sm:hidden text-gold-200">WhatsApp</span>
    </a>
  );
}
