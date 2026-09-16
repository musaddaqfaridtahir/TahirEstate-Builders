"use client";

import React from "react";
import { Sparkles, MessageCircle, ArrowDown, ShieldCheck, MapPin, Award, CheckCircle2, Phone } from "lucide-react";

export default function Hero() {
  const whatsappUrl =
    "https://wa.me/923001393020?text=Assalam-o-Alaikum%20Hafiz%20Ahmad%20Raza%20Sahib!%20I%20would%20like%20information%20regarding%20Lahore%20Union%20Green%20plots%20%26%20installment%20plans.";

  const metrics = [
    {
      value: "100%",
      label: "Secure File Transfer",
      subtext: "Complete Legal Verification",
    },
    {
      value: "3 Years",
      label: "Flexible Installments",
      subtext: "Convenient Monthly Schedule",
    },
    {
      value: "Prime",
      label: "Main College Road / NFC",
      subtext: "LDA Approved Location",
    },
    {
      value: "Direct",
      label: "Transparent Deals",
      subtext: "Zero Hidden Charges",
    },
  ];

  return (
    <section className="relative bg-gradient-to-b from-[#040e0b] via-[#091814] to-[#050d18] text-white overflow-hidden py-16 lg:py-24 border-b border-emerald-900/60">
      {/* Background Subtle Gold Pattern & Ambient Radial Glows */}
      <div 
        className="absolute inset-0 opacity-20 pointer-events-none"
        style={{
          backgroundImage: `radial-gradient(circle, #f59e0b 1px, transparent 1px)`,
          backgroundSize: '36px 36px'
        }}
      ></div>
      <div className="absolute -top-24 right-1/4 w-[600px] h-[600px] bg-emerald-600/20 rounded-full blur-[120px] pointer-events-none"></div>
      <div className="absolute bottom-0 left-1/4 w-[500px] h-[500px] bg-amber-500/15 rounded-full blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-16">
        
        {/* Main Hero Header Box */}
        <div className="text-center max-w-5xl mx-auto space-y-8">
          
          {/* Top Badge */}
          <div className="inline-flex items-center justify-center gap-2.5 px-6 py-2 rounded-full bg-[#082218]/90 border border-amber-500/40 text-amber-300 shadow-xl shadow-emerald-950/80 backdrop-blur-md">
            <Sparkles className="w-4 h-4 text-amber-400 animate-pulse" />
            <span className="text-xs sm:text-sm font-bold text-amber-300 tracking-wider uppercase font-sans">
              Hafiz Ahmad Raza – Lahore Union Green Specialist
            </span>
          </div>

          {/* Main English Heading */}
          <div className="space-y-6">
            <h1 className="text-4xl sm:text-6xl lg:text-7xl font-extrabold text-white tracking-tight leading-[1.15] drop-shadow-xl">
              Secure Real Estate Investment & <span className="text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400">Luxury Living in Lahore</span>
            </h1>

            {/* Subtitle Container */}
            <div className="max-w-4xl mx-auto bg-slate-900/90 border border-slate-800 p-6 sm:p-8 rounded-3xl backdrop-blur-xl shadow-2xl space-y-3">
              <div className="flex items-center justify-center">
                <span className="text-xl sm:text-2xl font-black tracking-widest uppercase text-transparent bg-clip-text bg-gradient-to-r from-amber-300 via-amber-400 to-emerald-400">
                  TAHIR BROTHERS ESTATE & BUILDERS
                </span>
              </div>
              <p className="text-base sm:text-xl text-slate-200 font-medium leading-relaxed text-center">
                Offering 3 Marla, 5 Marla, 10 Marla & Prime Commercial Plots in <strong className="text-white">Lahore Union Green</strong> on 3-Year Flexible Monthly Installment Plans.
              </p>
            </div>
          </div>

          {/* Call to Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
            {/* Primary Button */}
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-gradient-to-r from-emerald-600 via-emerald-500 to-emerald-600 hover:from-emerald-500 hover:to-emerald-400 text-white font-extrabold text-sm sm:text-base shadow-xl shadow-emerald-950/80 hover:scale-[1.03] transition-all border border-emerald-400/40 group"
            >
              <MessageCircle className="w-5 h-5 fill-white/20 group-hover:rotate-12 transition-transform" />
              <span>WhatsApp Direct Chat (+92 300 1393020)</span>
            </a>

            {/* Secondary Button */}
            <a
              href="#plots"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-slate-900/90 hover:bg-slate-800 text-amber-400 font-bold text-sm sm:text-base border border-amber-500/40 hover:border-amber-400 transition-all group shadow-lg"
            >
              <span>Explore Payment Plans</span>
              <ArrowDown className="w-5 h-5 text-amber-400 group-hover:translate-y-1 transition-transform" />
            </a>
          </div>

        </div>

        {/* Metrics Bar (4 Columns Desktop, 2 Columns Mobile) */}
        <div className="pt-8 border-t border-slate-800/80">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6">
            {metrics.map((metric, idx) => (
              <div
                key={idx}
                className="bg-slate-900/90 border border-slate-800 hover:border-emerald-500/60 rounded-2xl p-5 text-center transition-all duration-300 hover:shadow-2xl hover:shadow-emerald-950/60 backdrop-blur-md group"
              >
                <div className="text-3xl sm:text-4xl font-extrabold text-amber-400 font-mono tracking-tight group-hover:scale-105 transition-transform">
                  {metric.value}
                </div>
                <div className="text-base sm:text-lg font-bold text-white mt-1">
                  {metric.label}
                </div>
                <div className="text-xs text-emerald-400 tracking-wide uppercase mt-0.5 font-semibold">
                  {metric.subtext}
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
