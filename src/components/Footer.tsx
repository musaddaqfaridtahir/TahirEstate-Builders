"use client";

import React from "react";
import { Building2, ShieldCheck, MapPin, Phone, Clock, MessageCircle } from "lucide-react";

export default function Footer() {
  const whatsappUrl =
    "https://wa.me/923001393020?text=Assalam-o-Alaikum%20Hafiz%20Ahmad%20Raza%20Sahib!%20I%20am%20visiting%20Tahir%20Brothers%20Estate%20website.";

  return (
    <footer className="bg-slate-950 text-slate-400 text-sm border-t border-slate-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          
          {/* Column 1: Branding & Description */}
          <div className="space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-emerald-800 to-slate-900 flex items-center justify-center text-amber-400 border border-emerald-500/30 shadow-md">
                <Building2 className="w-6 h-6" />
              </div>
              <div>
                <span className="text-xl font-extrabold text-white uppercase tracking-tight block">
                  TAHIR BROTHERS
                </span>
                <span className="text-xs font-bold text-emerald-400 tracking-wider uppercase block">
                  Estate & Builders
                </span>
              </div>
            </div>

            <p className="text-sm font-bold text-amber-400 leading-relaxed">
              Premier Real Estate Advisory & Turnkey Construction in Lahore
            </p>

            <p className="text-xs text-slate-400 leading-relaxed font-sans">
              Official real estate consultants for <strong className="text-slate-200">Lahore Union Green</strong> with 100% legal safety, verified plot allotments, and turnkey house construction.
            </p>
          </div>

          {/* Column 2: Quick Links */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-900 pb-2">
              Quick Links
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li>
                <a href="#" className="hover:text-emerald-400 transition-colors">Home Page</a>
              </li>
              <li>
                <a href="#plots" className="hover:text-emerald-400 transition-colors">Lahore Union Green Plots</a>
              </li>
              <li>
                <a href="#calculator" className="hover:text-emerald-400 transition-colors">Installment Calculator</a>
              </li>
              <li>
                <a href="#consultant" className="hover:text-emerald-400 transition-colors">About Consultant</a>
              </li>
              <li>
                <a href="#construction" className="hover:text-emerald-400 transition-colors">Construction Services</a>
              </li>
              <li>
                <a href="#contact" className="hover:text-emerald-400 transition-colors">Office & Contact</a>
              </li>
            </ul>
          </div>

          {/* Column 3: Society & Plot Sizes */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-900 pb-2">
              Available Plot Sizes
            </h4>
            <ul className="space-y-2.5 text-xs">
              <li className="flex justify-between text-slate-300">
                <span>3 Marla Residential</span>
                <span className="text-emerald-400 font-bold font-mono">1.35 Million</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>5 Marla Residential</span>
                <span className="text-amber-400 font-bold font-mono">2.10 Million</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>10 Marla Residential</span>
                <span className="text-emerald-400 font-bold font-mono">3.80 Million</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>1 Kanal Luxury</span>
                <span className="text-emerald-400 font-bold font-mono">7.00 Million</span>
              </li>
              <li className="flex justify-between text-slate-300">
                <span>2 Marla Commercial</span>
                <span className="text-amber-400 font-bold font-mono">3.20 Million</span>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Location */}
          <div className="space-y-3 font-sans">
            <h4 className="text-xs font-bold text-white uppercase tracking-wider border-b border-slate-900 pb-2">
              Office Details
            </h4>
            <div className="space-y-3 text-xs">
              <div className="flex items-start gap-2 text-slate-300">
                <MapPin className="w-4 h-4 text-emerald-400 shrink-0 mt-0.5" />
                <span>Main College Road, Near NFC Society, Lahore</span>
              </div>

              <div className="flex items-center gap-2 text-slate-300">
                <Clock className="w-4 h-4 text-amber-400 shrink-0" />
                <span>10:00 AM – 09:00 PM</span>
              </div>

              <div>
                <span className="text-slate-400 block text-[11px]">Direct Phone & WhatsApp:</span>
                <a
                  href="tel:+923001393020"
                  className="font-mono font-bold text-emerald-400 text-sm hover:text-emerald-300"
                >
                  +92 300 1393020
                </a>
              </div>

              <div className="pt-2">
                <a
                  href={whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs shadow-md transition-all"
                >
                  <MessageCircle className="w-3.5 h-3.5 fill-white/20" />
                  <span>WhatsApp Consultant</span>
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Copyright Bar */}
        <div className="mt-12 pt-6 border-t border-slate-900 flex flex-col sm:flex-row items-center justify-between text-xs text-slate-500 gap-4 font-sans">
          <p>© {new Date().getFullYear()} Tahir Brothers Estate & Builders. All rights reserved.</p>
          <p className="flex items-center gap-1.5">
            <span>Lahore Union Green Specialist</span>
            <ShieldCheck className="w-4 h-4 text-emerald-500" />
          </p>
        </div>
      </div>
    </footer>
  );
}
