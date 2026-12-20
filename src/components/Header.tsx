"use client";

import React, { useState, useEffect } from "react";
import { Menu, X, Phone, MessageCircle, ChevronRight } from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

export default function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 24);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: "Payment Plans", href: "#plots" },
    { name: "Calculator", href: "#calculator" },
    { name: "Master Plan", href: "#master-plan" },
    { name: "Site Videos", href: "#videos" },
    { name: "Construction", href: "#construction" },
    { name: "Director", href: "#director" },
    { name: "Contact", href: "#contact" },
  ];

  const whatsappHref = buildWhatsAppUrl(
    `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib! I am visiting the Tahir Brothers Estate & Builders website and would like official details for Union Town Lahore.`
  );

  return (
    <header
      className={`sticky top-0 z-50 transition-all duration-300 ${
        isScrolled
          ? "bg-navy-950/95 backdrop-blur-xl shadow-luxury-dark border-b border-gold-500/25 py-2.5"
          : "bg-navy-950/90 backdrop-blur-md border-b border-white/10 py-3.5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between gap-4">
          {/* Official Brand Logo & Lockup */}
          <a href="#top" className="flex items-center gap-3 group shrink-0">
            <div className="relative w-12 h-12 sm:w-13 sm:h-13 rounded-full p-[2px] bg-gradient-to-tr from-gold-600 via-gold-300 to-gold-500 shadow-gold-glow group-hover:scale-105 transition-transform duration-300">
              <img
                src="/images/tahir-logo.png"
                alt="Tahir Brothers Estate & Builders Logo"
                className="w-full h-full rounded-full object-cover bg-white"
              />
            </div>

            <div className="flex flex-col">
              <span className="text-lg sm:text-xl font-extrabold text-white tracking-tight leading-none uppercase">
                TAHIR <span className="text-gold-400">BROTHERS</span>
              </span>
              <span className="text-[10px] sm:text-[11px] font-bold text-gold-300/90 tracking-[0.22em] uppercase mt-1">
                ESTATE &amp; BUILDERS
              </span>
            </div>
          </a>

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden xl:flex items-center gap-1 bg-navy-900/80 border border-gold-500/20 rounded-full px-3 py-1.5"
          >
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className="text-xs font-semibold text-slate-200 hover:text-gold-300 hover:bg-white/5 px-3.5 py-1.5 rounded-full transition-colors tracking-wide"
              >
                {link.name}
              </a>
            ))}
          </nav>

          {/* Desktop CTA Actions */}
          <div className="hidden sm:flex items-center gap-2.5 shrink-0">
            <a
              href={`tel:${SITE_CONFIG.phoneRaw}`}
              className="hidden md:inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/5 hover:bg-white/10 text-slate-100 font-semibold text-xs border border-white/15 transition-colors tabular-nums"
            >
              <Phone className="w-3.5 h-3.5 text-gold-400" />
              <span>{SITE_CONFIG.phoneDisplay}</span>
            </a>

            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-gradient-to-r from-gold-500 via-gold-400 to-gold-500 hover:brightness-110 text-navy-950 font-extrabold text-xs shadow-gold-glow transition-all"
            >
              <MessageCircle className="w-3.5 h-3.5 fill-navy-950/15" />
              <span>Book Consultation</span>
            </a>

            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="xl:hidden p-2 rounded-xl bg-white/5 text-gold-300 hover:bg-white/10 border border-gold-500/20 transition-colors"
              aria-label="Toggle navigation menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

          {/* Mobile Hamburger */}
          <div className="flex sm:hidden items-center gap-2">
            <a
              href={whatsappHref}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gold-500 text-navy-950 font-bold text-xs"
            >
              <MessageCircle className="w-3.5 h-3.5" />
              <span>WhatsApp</span>
            </a>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl bg-white/5 text-gold-300 border border-gold-500/20"
              aria-label="Toggle menu"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile / Tablet Drawer */}
      {mobileMenuOpen && (
        <div className="xl:hidden bg-navy-950 border-t border-gold-500/20 px-5 pt-4 pb-6 shadow-luxury-dark">
          <div className="max-w-7xl mx-auto flex flex-col gap-2">
            <div className="p-3.5 rounded-2xl bg-navy-900 border border-gold-500/25 flex items-center justify-between mb-2">
              <div>
                <p className="text-[11px] text-gold-400 font-bold uppercase tracking-wider">
                  {SITE_CONFIG.mdTitle}
                </p>
                <p className="text-sm font-bold text-white">{SITE_CONFIG.mdName}</p>
                <p className="text-xs text-emerald-400 font-medium">
                  Union Town Lahore Official Advisory
                </p>
              </div>
              <a
                href={`tel:${SITE_CONFIG.phoneRaw}`}
                className="p-2.5 rounded-full bg-gold-500 text-navy-950 shadow-md"
                aria-label={`Call ${SITE_CONFIG.phoneDisplay}`}
              >
                <Phone className="w-4 h-4" />
              </a>
            </div>

            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-sm font-semibold text-slate-200 hover:text-gold-400 py-2.5 border-b border-white/10 flex items-center justify-between"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-gold-500/70" />
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
