"use client";

import React from "react";
import { MessageCircle } from "lucide-react";

export default function FloatingWhatsApp() {
  const whatsappUrl =
    "https://wa.me/923001393020?text=Assalam-o-Alaikum%20Hafiz%20Ahmad%20Raza%20Sahib!%20I%20want%20to%20inquire%20about%20Lahore%20Union%20Green%20plots%20%26%20construction.";

  return (
    <a
      href={whatsappUrl}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Contact Hafiz Ahmad Raza on WhatsApp"
      className="fixed bottom-6 right-6 z-50 flex items-center gap-2.5 px-4 py-3 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-xs shadow-2xl shadow-emerald-950/80 border border-emerald-400/40 hover:scale-105 transition-all duration-300 group"
    >
      <span className="relative flex h-3 w-3">
        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75"></span>
        <span className="relative inline-flex rounded-full h-3 w-3 bg-amber-400"></span>
      </span>
      <MessageCircle className="w-5 h-5 fill-white/20 group-hover:rotate-12 transition-transform" />
      <span className="hidden sm:inline">Hafiz Ahmad Raza (+92 300 1393020)</span>
      <span className="sm:hidden">WhatsApp</span>
    </a>
  );
}
