"use client";

import React from "react";
import { MapPin, Clock, Phone } from "lucide-react";

export default function TopBar() {
  return (
    <div className="bg-slate-950 text-slate-300 text-xs py-2 px-4 border-b border-slate-800">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-2">
        {/* Left Side: Address & Office Hours */}
        <div className="flex flex-wrap items-center justify-center md:justify-start gap-4 sm:gap-6">
          <div className="flex items-center gap-1.5 hover:text-emerald-400 transition-colors">
            <MapPin className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
            <span>Main College Road, Near NFC Society, Lahore</span>
          </div>

          <div className="hidden sm:flex items-center gap-1.5 hover:text-amber-400 transition-colors">
            <Clock className="w-3.5 h-3.5 text-amber-500 shrink-0" />
            <span>Office Hours: 10:00 AM - 09:00 PM</span>
          </div>
        </div>

        {/* Right Side: Direct Call Line */}
        <div className="flex items-center gap-4">
          <a
            href="tel:+923001393020"
            className="flex items-center gap-1.5 font-medium text-slate-200 hover:text-emerald-400 transition-colors bg-slate-900 px-3 py-1 rounded-full border border-slate-700"
          >
            <Phone className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="font-mono font-bold">+92 300 1393020</span>
          </a>
        </div>
      </div>
    </div>
  );
}
