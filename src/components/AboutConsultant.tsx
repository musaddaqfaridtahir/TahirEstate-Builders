"use client";

import React from "react";
import { UserCheck, ShieldCheck, Phone, MessageCircle, MapPin, CheckCircle2, Clock, Award } from "lucide-react";

export default function AboutConsultant() {
  const whatsappUrl =
    "https://wa.me/923001393020?text=Assalam-o-Alaikum%20Hafiz%20Ahmad%20Raza%20Sahib!%20I%20would%20like%20to%20schedule%20a%20site%20visit%20for%20Lahore%20Union%20Green.";

  const trustPoints = [
    { title: "Verified Legal Files", sub: "100% Documented Title Verification" },
    { title: "Zero Hidden Charges", sub: "Transparent Fixed Pricing Structure" },
    { title: "Fast Title Transfer", sub: "Official Society Transfer Assistance" },
    { title: "Guided Site Visits", sub: "Complimentary On-Ground Tour" },
  ];

  return (
    <section id="consultant" className="py-20 bg-white relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Left Column: Highlight Card */}
          <div className="lg:col-span-5">
            <div className="bg-gradient-to-b from-slate-950 via-emerald-950 to-slate-950 rounded-3xl p-8 text-white shadow-2xl border border-emerald-600/40 relative overflow-hidden">
              
              {/* Background Decorative Glow */}
              <div className="absolute top-0 right-0 w-48 h-48 bg-amber-500/15 rounded-full blur-2xl pointer-events-none"></div>

              <div className="relative z-10 space-y-6">
                {/* Consultant Emblem */}
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-tr from-amber-400 via-emerald-500 to-amber-300 p-1 shadow-lg">
                  <div className="w-full h-full bg-slate-950 rounded-[14px] flex items-center justify-center border border-amber-400/40">
                    <UserCheck className="w-10 h-10 text-amber-400" />
                  </div>
                </div>

                <div>
                  <span className="text-xs font-bold text-amber-400 uppercase tracking-widest block mb-1">
                    Lead Real Estate Consultant
                  </span>
                  <h3 className="text-2xl sm:text-3xl font-extrabold text-white leading-snug">
                    Hafiz Ahmad Raza
                  </h3>
                  <p className="text-xs font-bold text-amber-400 tracking-wider uppercase mt-1">
                    Tahir Brothers Estate & Builders
                  </p>
                  <p className="text-emerald-400 text-xs font-semibold mt-0.5">
                    Lahore Union Green Specialist
                  </p>
                </div>

                {/* Direct Contact Box */}
                <div className="space-y-3 pt-4 border-t border-slate-800 text-xs">
                  <div className="flex items-start gap-2.5">
                    <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                    <div>
                      <span className="text-slate-400 block font-medium">Office Address:</span>
                      <span className="font-bold text-white">Main College Road, Near NFC Society, Lahore</span>
                    </div>
                  </div>

                  <div className="flex items-center gap-2.5">
                    <Phone className="w-4 h-4 text-amber-400 shrink-0" />
                    <div>
                      <span className="text-slate-400 block font-medium">Direct Contact:</span>
                      <a
                        href="tel:+923001393020"
                        className="font-mono font-bold text-amber-400 text-sm hover:underline"
                      >
                        +92 300 1393020
                      </a>
                    </div>
                  </div>
                </div>

                {/* WhatsApp Action */}
                <div className="pt-2">
                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-md text-sm"
                  >
                    <MessageCircle className="w-4 h-4 fill-white/20" />
                    <span>Schedule a Site Visit</span>
                  </a>
                </div>

              </div>
            </div>
          </div>

          {/* Right Column: Key Trust Points */}
          <div className="lg:col-span-7 space-y-6">
            
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold">
              <Award className="w-4 h-4 text-emerald-700" />
              <span>Trusted Real Estate Advisory</span>
            </div>

            <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
              Transparent & Secure Property Investment with <span className="text-emerald-700">Hafiz Ahmad Raza</span>
            </h2>

            <p className="text-slate-600 text-sm sm:text-base leading-relaxed font-sans">
              <strong className="text-slate-900">Tahir Brothers Estate & Builders</strong> provides end-to-end guidance for buyers in Lahore Union Green with 100% legal clarity, direct society allotment, and complete transfer assistance.
            </p>

            {/* 4 Key Trust Points Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
              {trustPoints.map((pt, idx) => (
                <div
                  key={idx}
                  className="p-5 rounded-2xl bg-slate-50 border border-slate-200/80 hover:border-emerald-500/40 transition-all space-y-1 shadow-sm"
                >
                  <div className="flex items-center gap-2 text-slate-900 font-bold">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
                    <span className="text-base font-bold text-slate-900">{pt.title}</span>
                  </div>
                  <p className="text-xs text-slate-500 font-sans pl-7 font-medium">{pt.sub}</p>
                </div>
              ))}
            </div>

            {/* Direct Contact Card Highlight */}
            <div className="p-5 rounded-2xl bg-amber-50 border border-amber-200 flex flex-col sm:flex-row items-center justify-between gap-4">
              <div className="space-y-0.5 text-center sm:text-left">
                <span className="text-base font-bold text-amber-950 block">
                  Direct Office Consultation Available
                </span>
                <span className="text-xs text-amber-900 font-sans">
                  Main College Road, Near NFC Society, Lahore • +92 300 1393020
                </span>
              </div>

              <a
                href="tel:+923001393020"
                className="shrink-0 px-6 py-3 rounded-xl bg-slate-900 text-amber-400 font-bold text-sm shadow-md hover:bg-slate-800 transition-colors flex items-center gap-2"
              >
                <Phone className="w-4 h-4" />
                <span>Call Now</span>
              </a>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
