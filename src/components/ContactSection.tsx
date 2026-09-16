"use client";

import React, { useState } from "react";
import { MapPin, Phone, Clock, MessageCircle, CheckCircle2, User } from "lucide-react";

export default function ContactSection() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    interest: "Lahore Union Green Residential Plot",
    message: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const whatsappMsg = encodeURIComponent(
      `Assalam-o-Alaikum Hafiz Ahmad Raza Sahib!\nName: ${formData.name}\nPhone: ${formData.phone}\nRequirement: ${formData.interest}\nMessage: ${formData.message}`
    );
    window.open(`https://wa.me/923001393020?text=${whatsappMsg}`, "_blank");
    setSubmitted(true);
  };

  return (
    <section id="contact" className="py-20 bg-slate-50 relative border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold">
            <MapPin className="w-4 h-4 text-emerald-700" />
            <span>Office Location & Inquiries</span>
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-slate-900 tracking-tight leading-tight">
            Get in Touch with Tahir Brothers Estate & Builders
          </h2>
          <p className="text-sm sm:text-base text-slate-600 font-sans">
            Visit our main office or send a direct inquiry to Hafiz Ahmad Raza (+92 300 1393020).
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left Column: Direct Contact Info Card */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-luxury space-y-6">
              
              <h3 className="text-2xl font-extrabold text-slate-900 border-b border-slate-100 pb-3">
                Main Office Lahore
              </h3>

              <div className="space-y-4 font-sans text-sm">
                
                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Office Address</h4>
                    <p className="font-bold text-slate-900 mt-0.5">
                      Main College Road, Near NFC Society, Lahore
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-50 border border-amber-200 flex items-center justify-center text-amber-700 shrink-0">
                    <Clock className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Office Hours</h4>
                    <p className="font-bold text-slate-900 mt-0.5">
                      10:00 AM – 09:00 PM (Monday to Sunday)
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-10 h-10 rounded-xl bg-emerald-50 border border-emerald-200 flex items-center justify-center text-emerald-700 shrink-0">
                    <Phone className="w-5 h-5" />
                  </div>
                  <div>
                    <h4 className="text-xs font-bold text-slate-400 uppercase tracking-wider">Direct Call / WhatsApp</h4>
                    <a
                      href="tel:+923001393020"
                      className="text-lg font-extrabold text-emerald-700 hover:text-emerald-800 font-mono block mt-0.5"
                    >
                      +92 300 1393020
                    </a>
                  </div>
                </div>

              </div>

              {/* Direct WhatsApp Callout */}
              <div className="p-4 rounded-2xl bg-slate-950 text-white space-y-2 border border-slate-800">
                <div className="flex justify-between items-center text-xs">
                  <span className="text-amber-400 font-bold">Hafiz Ahmad Raza</span>
                  <span className="text-emerald-400 font-semibold">Lahore Union Green</span>
                </div>
                <p className="text-xs text-slate-300 font-sans">
                  Direct plot allotment, file verification, and booking support.
                </p>
              </div>

            </div>
          </div>

          {/* Right Column: Inquiry Form */}
          <div className="lg:col-span-7 bg-white rounded-3xl p-7 sm:p-8 border border-slate-200 shadow-luxury">
            
            <div className="mb-6">
              <h3 className="text-2xl font-extrabold text-slate-900">
                Send a Direct Inquiry to Hafiz Ahmad Raza
              </h3>
              <p className="text-xs text-slate-500 font-sans mt-1">
                Fill out the form below to initiate a direct WhatsApp conversation.
              </p>
            </div>

            {submitted ? (
              <div className="p-8 rounded-2xl bg-emerald-50 border border-emerald-200 text-center space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h4 className="text-lg font-bold text-emerald-900">Inquiry Received!</h4>
                <p className="text-xs text-emerald-800 font-sans">
                  Opening WhatsApp chat with Hafiz Ahmad Raza (+92 300 1393020)...
                </p>
                <button
                  onClick={() => setSubmitted(false)}
                  className="px-4 py-2 bg-emerald-700 text-white rounded-lg text-xs font-bold"
                >
                  Send Another Inquiry
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 font-sans text-sm">
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      Your Full Name *
                    </label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Ali Raza"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    />
                  </div>

                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                      WhatsApp Contact Number *
                    </label>
                    <input
                      type="tel"
                      required
                      placeholder="0300 1234567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Requirement Category
                  </label>
                  <select
                    value={formData.interest}
                    onChange={(e) => setFormData({ ...formData, interest: e.target.value })}
                    className="w-full px-4 py-3 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  >
                    <option value="Lahore Union Green Residential Plot">3 / 5 / 10 Marla Residential Plot</option>
                    <option value="Lahore Union Green Commercial Plot">Commercial Plot (Main Boulevard)</option>
                    <option value="House Construction Consultation">House Construction (Grey Structure / Turnkey)</option>
                    <option value="Site Visit Request">Schedule Free Guided Site Visit</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase tracking-wider mb-1">
                    Your Message / Specific Requirements
                  </label>
                  <textarea
                    rows={4}
                    placeholder="Tell us about your preferred plot size, installment budget, or timeline..."
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    className="w-full p-4 rounded-xl border border-slate-300 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-all shadow-md text-sm"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span>Send Message via WhatsApp (+92 300 1393020)</span>
                </button>

              </form>
            )}

          </div>

        </div>

      </div>
    </section>
  );
}
