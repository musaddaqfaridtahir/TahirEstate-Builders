"use client";

import React, { useState, useEffect } from "react";
import { Building2, Menu, X, Phone, ChevronRight } from "lucide-react";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Home", href: "#" },
    { name: "Plots & Pricing", href: "#plots" },
    { name: "Installment Calculator", href: "#calculator" },
    { name: "About Consultant", href: "#consultant" },
    { name: "Construction Services", href: "#construction" },
    { name: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg border-b border-slate-200 py-2.5"
          : "bg-white py-3.5 border-b border-slate-200/80"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo & Brand Info */}
          <a href="#" className="flex items-center gap-3.5 group">
            {/* Logo Emblem */}
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-emerald-800 via-emerald-700 to-slate-900 p-0.5 shadow-md group-hover:scale-105 transition-transform duration-300 shrink-0">
              <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center border border-amber-500/30">
                <Building2 className="w-6 h-6 text-amber-400 group-hover:rotate-6 transition-transform" />
              </div>
            </div>

            {/* Brand Title & Balanced Subtext */}
            <div className="flex flex-col">
              <span className="text-2xl sm:text-3xl font-black text-slate-900 tracking-tight leading-none uppercase">
                TAHIR <span className="text-emerald-700">BROTHERS</span>
              </span>
              <span className="text-xs sm:text-sm font-extrabold text-amber-600 tracking-[0.22em] uppercase mt-1 border-t border-slate-200/80 pt-0.5">
                ESTATE & BUILDERS
              </span>
            </div>
          </a>

          {/* Desktop Executive Navigation Bar */}
          <nav className="hidden lg:flex items-center gap-1 bg-slate-100/90 border border-slate-200 rounded-full px-4 py-1.5 backdrop-blur-md shadow-inner">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-extrabold text-slate-700 hover:text-emerald-700 hover:bg-white px-3.5 py-1.5 rounded-full transition-all duration-200 uppercase tracking-wider"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Right Direct Call Button */}
          <div className="hidden sm:flex items-center gap-3">
            <a
              href="tel:+923001393020"
              className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded-full bg-slate-900 hover:bg-slate-800 text-amber-400 font-bold text-xs shadow-md border border-slate-800 transition-all font-mono"
            >
              <Phone className="w-3.5 h-3.5 text-emerald-400" />
              <span>+92 300 1393020</span>
            </a>
          </div>

          {/* Mobile Menu Toggle Button */}
          <div className="flex sm:hidden items-center gap-2">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-lg bg-slate-100 text-slate-800 hover:bg-slate-200 transition-colors"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6 text-emerald-800" /> : <Menu className="w-6 h-6 text-slate-800" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Drawer Menu */}
      {mobileMenuOpen && (
        <div className="lg:hidden bg-slate-900 border-b border-slate-800 text-slate-100 px-5 pt-4 pb-6 mt-2 shadow-2xl animate-in slide-in-from-top duration-300">
          <div className="flex flex-col gap-3">
            {/* Consultant info pill */}
            <div className="p-3.5 rounded-xl bg-slate-800/90 border border-slate-700 flex items-center justify-between mb-2">
              <div>
                <p className="text-xs text-amber-400 font-semibold uppercase tracking-wider font-sans">Tahir Brothers</p>
                <p className="text-sm font-bold text-white">Estate & Builders</p>
                <p className="text-xs text-emerald-400 font-bold">Lahore Union Green Specialist</p>
              </div>
              <a
                href="tel:+923001393020"
                className="p-2.5 rounded-full bg-emerald-600 text-white shadow"
                aria-label="Call +92 300 1393020"
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-bold text-slate-200 hover:text-emerald-400 py-2 border-b border-slate-800 flex items-center justify-between uppercase tracking-wider"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-slate-500" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
