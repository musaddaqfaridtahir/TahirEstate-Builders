"use client";

import React, { useState } from "react";
import {
  MapPin,
  Phone,
  Clock,
  MessageCircle,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
} from "lucide-react";
import { SITE_CONFIG, buildWhatsAppUrl } from "@/data/unionTownData";

interface FormErrors {
  name?: string;
  phone?: string;
}

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    cityCountry: "",
    interest: "5 Marla Residential Plot (PKR 1.25 Cr)",
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validateForm = (): FormErrors => {
    const nextErrors: FormErrors = {};
    const trimmedName = formData.name.trim();
    const trimmedPhone = formData.phone.trim();
    const digitCount = trimmedPhone.replace(/\D/g, "").length;

    if (trimmedName.length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }

    if (!trimmedPhone) {
      nextErrors.phone = "Please enter your WhatsApp or phone number.";
    } else if (!/^[+\d\s\-()]+$/.test(trimmedPhone) || digitCount < 10 || digitCount > 15) {
      nextErrors.phone =
        "Please enter a valid phone number with 10 to 15 digits (e.g. +92 300 1234567).";
    }

    return nextErrors;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const validationErrors = validateForm();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }

    setErrors({});
    const whatsappMsg =
      `Assalam-o-Alaikum ${SITE_CONFIG.mdName} Sahib!\n` +
      `New Union Town Lahore Inquiry from Tahir Brothers Website:\n` +
      `• Name: ${formData.name.trim()}\n` +
      `• WhatsApp / Phone: ${formData.phone.trim()}\n` +
      (formData.cityCountry.trim() ? `• City / Country: ${formData.cityCountry.trim()}\n` : "") +
      `• Requirement: ${formData.interest}\n` +
      (formData.message.trim() ? `• Message: ${formData.message.trim()}` : "");

    window.open(buildWhatsAppUrl(whatsappMsg), "_blank", "noopener,noreferrer");
    setSubmitted(true);
  };

  return (
    <section
      id="contact"
      className="scroll-mt-24 py-20 lg:py-24 bg-ivory-50 relative border-b border-ivory-200"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <div className="text-center max-w-3xl mx-auto mb-14 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B0D10] text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
            <MapPin className="w-4 h-4 text-gold-400" />
            <span>Direct Office &amp; VIP Booking Desk</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-bold text-navy-950">
            Connect with {SITE_CONFIG.brandName}
          </h2>
          <p className="text-sm sm:text-base text-slate-600">
            Visit our sales office in Union Town Lahore or send an instant inquiry
            directly to Managing Director{" "}
            <strong className="text-navy-950">{SITE_CONFIG.mdName}</strong>.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Left: Office Information Card */}
          <div className="lg:col-span-5">
            <div className="bg-[#0B0D10] text-white rounded-3xl p-7 sm:p-8 border border-gold-500/30 shadow-luxury-dark space-y-6 h-full flex flex-col justify-between">
              <div className="space-y-6">
                <div className="flex items-center gap-3.5 border-b border-white/10 pb-5">
                  <img
                    src="/images/tahir-logo-light.png"
                    alt="Tahir Brothers Estate & Builders"
                    width={52}
                    height={52}
                    loading="lazy"
                    className="w-12 h-12 object-contain shrink-0"
                  />
                  <div>
                    <h3 className="font-serif text-xl font-bold text-white">
                      Union Town Lahore Office
                    </h3>
                    <p className="text-xs text-gold-300">
                      Official Sales &amp; Construction Desk
                    </p>
                  </div>
                </div>

                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                      <MapPin className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Office Address
                      </span>
                      <p className="font-semibold text-white mt-0.5 text-sm leading-snug">
                        {SITE_CONFIG.officeAddressDetail}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gold-500/15 border border-gold-500/30 flex items-center justify-center text-gold-400 shrink-0">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Office Hours
                      </span>
                      <p className="font-semibold text-white mt-0.5">
                        {SITE_CONFIG.officeHours}
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="w-10 h-10 rounded-xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-400 shrink-0">
                      <Phone className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider block">
                        Direct Call / WhatsApp
                      </span>
                      <a
                        href={`tel:${SITE_CONFIG.phoneRaw}`}
                        className="text-lg font-extrabold text-gold-300 hover:text-gold-200 tabular-nums block mt-0.5"
                      >
                        {SITE_CONFIG.phoneDisplay}
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${SITE_CONFIG.phoneRaw}`}
                  className="w-full inline-flex items-center justify-center gap-2 py-3 px-4 rounded-xl bg-gradient-to-r from-[#D4AF37] to-[#E5C158] hover:brightness-110 text-[#0B0D10] font-extrabold text-xs shadow-md transition-all"
                >
                  <Phone className="w-3.5 h-3.5" />
                  <span>Call Direct ({SITE_CONFIG.phoneDisplay})</span>
                </a>

                <div className="p-4 rounded-2xl bg-[#111419] border border-gold-500/25 space-y-1.5">
                  <div className="flex items-center justify-between text-xs">
                    <span className="text-gold-400 font-bold">{SITE_CONFIG.mdName}</span>
                    <span className="text-emerald-400 font-semibold inline-flex items-center gap-1">
                      <ShieldCheck className="w-3.5 h-3.5" />
                      {SITE_CONFIG.mdTitle}
                    </span>
                  </div>
                  <p className="text-xs text-slate-300">
                    Direct allotment verification, CAD map marking, site tours &amp;
                    turnkey construction quotes.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Validated Direct WhatsApp Lead Capture Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-ivory-200 shadow-luxury">
            <div className="mb-6">
              <h3 className="font-serif text-2xl sm:text-3xl font-bold text-navy-950">
                Request Official Rates, Map or Site Visit
              </h3>
              <p className="text-xs sm:text-sm text-slate-500 mt-1">
                Submit your requirements below to open an instant pre-filled WhatsApp
                conversation with {SITE_CONFIG.mdName}.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <p className="text-lg font-extrabold text-emerald-950">
                  Inquiry Ready on WhatsApp!
                </p>
                <p className="text-xs sm:text-sm text-emerald-800">
                  Connecting you directly with {SITE_CONFIG.mdName} (
                  {SITE_CONFIG.phoneDisplay})...
                </p>
                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="px-5 py-2.5 bg-[#0B0D10] text-gold-300 rounded-xl text-xs font-bold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-4 text-sm">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5"
                    >
                      Your Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      aria-invalid={Boolean(errors.name)}
                      aria-describedby={errors.name ? "contact-name-error" : undefined}
                      placeholder="e.g. Muhammad Usman"
                      value={formData.name}
                      onChange={(e) => {
                        setFormData({ ...formData, name: e.target.value });
                        if (errors.name) setErrors((prev) => ({ ...prev, name: undefined }));
                      }}
                      className={`w-full px-4 py-3 rounded-xl border bg-ivory-50/50 focus:bg-white focus:ring-2 outline-none transition-all ${
                        errors.name
                          ? "border-red-500 focus:ring-red-400"
                          : "border-ivory-200 focus:ring-gold-500 focus:border-gold-500"
                      }`}
                    />
                    {errors.name && (
                      <p
                        id="contact-name-error"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-red-600 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.name}</span>
                      </p>
                    )}
                  </div>

                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5"
                    >
                      WhatsApp / Phone Number *
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      required
                      aria-invalid={Boolean(errors.phone)}
                      aria-describedby={errors.phone ? "contact-phone-error" : undefined}
                      placeholder="+92 300 1234567 / +44 / +971"
                      value={formData.phone}
                      onChange={(e) => {
                        setFormData({ ...formData, phone: e.target.value });
                        if (errors.phone) setErrors((prev) => ({ ...prev, phone: undefined }));
                      }}
                      className={`w-full px-4 py-3 rounded-xl border bg-ivory-50/50 focus:bg-white focus:ring-2 outline-none transition-all ${
                        errors.phone
                          ? "border-red-500 focus:ring-red-400"
                          : "border-ivory-200 focus:ring-gold-500 focus:border-gold-500"
                      }`}
                    />
                    {errors.phone && (
                      <p
                        id="contact-phone-error"
                        role="alert"
                        className="mt-1.5 text-xs font-semibold text-red-600 flex items-center gap-1"
                      >
                        <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                        <span>{errors.phone}</span>
                      </p>
                    )}
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-city"
                      className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5"
                    >
                      City / Country (Optional)
                    </label>
                    <input
                      id="contact-city"
                      type="text"
                      placeholder="e.g. Lahore, Dubai, London"
                      value={formData.cityCountry}
                      onChange={(e) =>
                        setFormData({ ...formData, cityCountry: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-ivory-200 bg-ivory-50/50 focus:bg-white focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-interest"
                      className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5"
                    >
                      Requirement Category
                    </label>
                    <select
                      id="contact-interest"
                      value={formData.interest}
                      onChange={(e) =>
                        setFormData({ ...formData, interest: e.target.value })
                      }
                      className="w-full px-4 py-3 rounded-xl border border-ivory-200 bg-ivory-50/50 focus:bg-white focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                    >
                      <option value="3 Marla Residential Plot (PKR 84.95 Lac)">
                        3 Marla Residential (PKR 84.95 Lac)
                      </option>
                      <option value="5 Marla Residential Plot (PKR 1.25 Cr)">
                        5 Marla Residential (PKR 1.25 Crore)
                      </option>
                      <option value="10 Marla Residential Plot (PKR 2.60 Cr)">
                        10 Marla Residential (PKR 2.60 Crore)
                      </option>
                      <option value="1 Kanal Residential Plot (PKR 4.70 Cr)">
                        1 Kanal Residential (PKR 4.70 Crore)
                      </option>
                      <option value="2.66 Marla Commercial (Overseas / C Block)">
                        2.66 Marla Commercial (Overseas / C Block)
                      </option>
                      <option value="Union Downtown Commercial (4 / 6 / 8 / 10 Marla)">
                        Union Downtown / Pine Ave Commercial (4–10 Marla)
                      </option>
                      <option value="House / Plaza Construction (Grey or Turnkey)">
                        House / Commercial Plaza Construction
                      </option>
                      <option value="Guided Site Visit / Overseas Video Tour">
                        Schedule Site Visit / Live Video Tour
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-bold text-navy-900 uppercase tracking-wider mb-1.5"
                  >
                    Specific Message or Preferred Block
                  </label>
                  <textarea
                    id="contact-message"
                    rows={3}
                    placeholder="Mention preferred block (A–F or Overseas), cash vs 2-year installment preference, or construction area..."
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full p-4 rounded-xl border border-ivory-200 bg-ivory-50/50 focus:bg-white focus:ring-2 focus:ring-gold-500 focus:border-gold-500 outline-none transition-all"
                  />
                </div>

                <button
                  type="submit"
                  className="w-full inline-flex items-center justify-center gap-2.5 py-4 px-6 rounded-xl bg-[#0B0D10] hover:bg-navy-800 text-gold-300 font-extrabold text-sm shadow-luxury transition-colors"
                >
                  <MessageCircle className="w-4 h-4 text-emerald-400" />
                  <span>
                    Send Direct Inquiry via WhatsApp ({SITE_CONFIG.phoneDisplay})
                  </span>
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
