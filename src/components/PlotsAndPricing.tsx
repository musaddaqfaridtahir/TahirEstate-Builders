"use client";

import React, { useState } from "react";
import { ShieldCheck, MessageCircle, MapPin, Sparkles, Building, ArrowUpRight, Check, CheckCircle2 } from "lucide-react";

interface PlotOption {
  id: string;
  titleUrdu: string;
  sizeEnglish: string;
  category: "رہائشی" | "کمرشل";
  totalPrice: string;
  downPayment: string;
  monthlyInstallment: string;
  tagUrdu: string;
  tagColor: string;
  popular?: boolean;
}

export default function PlotsAndPricing() {
  const [activeTab, setActiveTab] = useState<"تمام پلاٹس" | "رہائشی" | "کمرشل">("تمام پلاٹس");

  const plotListings: PlotOption[] = [
    {
      id: "ug-3m-res",
      titleUrdu: "3 مرلہ رہائشی پلاٹ",
      sizeEnglish: "3 Marla Residential",
      category: "رہائشی",
      totalPrice: "13,50,000",
      downPayment: "2,50,000",
      monthlyInstallment: "15,000",
      tagUrdu: "بجٹ فرینڈلی",
      tagColor: "bg-emerald-100 text-emerald-800 border-emerald-300",
    },
    {
      id: "ug-5m-res",
      titleUrdu: "5 مرلہ رہائشی پلاٹ",
      sizeEnglish: "5 Marla Residential",
      category: "رہائشی",
      totalPrice: "21,00,000",
      downPayment: "3,50,000",
      monthlyInstallment: "25,000",
      tagUrdu: "ہاٹ ڈیل",
      tagColor: "bg-amber-500 text-slate-950 border-amber-400 font-extrabold",
      popular: true,
    },
    {
      id: "ug-10m-res",
      titleUrdu: "10 مرلہ رہائشی پلاٹ",
      sizeEnglish: "10 Marla Residential",
      category: "رہائشی",
      totalPrice: "38,00,000",
      downPayment: "6,00,000",
      monthlyInstallment: "45,000",
      tagUrdu: "پرائم لوکیشن",
      tagColor: "bg-blue-100 text-blue-800 border-blue-300",
    },
    {
      id: "ug-1k-res",
      titleUrdu: "1 کنال لکژری پلاٹ",
      sizeEnglish: "1 Kanal Luxury Residential",
      category: "رہائشی",
      totalPrice: "70,00,000",
      downPayment: "12,00,000",
      monthlyInstallment: "80,000",
      tagUrdu: "محدود انوینٹری",
      tagColor: "bg-purple-100 text-purple-800 border-purple-300",
    },
    {
      id: "ug-2m-comm",
      titleUrdu: "2 مرلہ کمرشل پلاٹ",
      sizeEnglish: "2 Marla Commercial",
      category: "کمرشل",
      totalPrice: "32,00,000",
      downPayment: "5,50,000",
      monthlyInstallment: "40,000",
      tagUrdu: "مین بلیوارڈ کمرشل",
      tagColor: "bg-amber-100 text-amber-900 border-amber-300 font-extrabold",
      popular: true,
    },
  ];

  const filteredPlots =
    activeTab === "تمام پلاٹس"
      ? plotListings
      : plotListings.filter((plot) => plot.category === activeTab);

  const getWhatsAppLink = (plot: PlotOption) => {
    const text = encodeURIComponent(
      `السلام علیکم حافظ احمد رضا صاحب!\nمیں لاہور یونین گرین میں ${plot.titleUrdu} (${plot.sizeEnglish}) کی تفصیلات لینا چاہتا ہوں۔\n- کل قیمت: PKR ${plot.totalPrice}\n- ڈاؤن پیمنٹ: PKR ${plot.downPayment}\n- ماہانہ قسط: PKR ${plot.monthlyInstallment}\nبراہ کرم سوسائٹی میپ اور بُکنگ کی تفصیلات شیئر کریں۔`
    );
    return `https://wa.me/923001393020?text=${text}`;
  };

  return (
    <section id="plots" className="py-20 bg-slate-50 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-4">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-emerald-100 border border-emerald-300 text-emerald-800 text-xs font-bold">
            <ShieldCheck className="w-4 h-4 text-emerald-700" />
            <span>لاہور یونین گرین – پلاٹس و پیمنٹ پلان</span>
          </div>

          <h2 className="font-urdu text-4xl sm:text-5xl font-bold text-amber-900 leading-tight">
            لاہور یونین گرین – اقساط پلان و پلاٹ انوینٹری
          </h2>

          <p className="text-sm sm:text-base text-slate-600 font-sans">
            Choose your plot size in <strong className="text-slate-900">Lahore Union Green</strong> with direct consultation from <strong className="text-emerald-800">Hafiz Ahmad Raza</strong>. Complete legal safety and 3-year easy installment schedules.
          </p>

          {/* Category Filter Tabs */}
          <div className="flex justify-center items-center gap-3 pt-4">
            {(["تمام پلاٹس", "رہائشی", "کمرشل"] as const).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`px-6 py-2.5 rounded-full font-urdu text-xl transition-all duration-300 border ${
                  activeTab === tab
                    ? "bg-slate-900 text-amber-400 font-bold border-slate-800 shadow-lg scale-105"
                    : "bg-white text-slate-700 hover:bg-slate-200 border-slate-300"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>

        {/* Plots Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredPlots.map((plot) => (
            <div
              key={plot.id}
              className={`bg-white rounded-3xl border transition-all duration-300 flex flex-col justify-between overflow-hidden group hover:scale-[1.02] ${
                plot.popular
                  ? "border-emerald-500 shadow-xl shadow-emerald-950/10 ring-2 ring-emerald-500/20"
                  : "border-slate-200 shadow-luxury hover:border-emerald-300 hover:shadow-2xl"
              }`}
            >
              {/* Card Header & Badge */}
              <div className="p-6 sm:p-7 space-y-5">
                
                <div className="flex items-center justify-between">
                  <span className={`px-3 py-1 rounded-full text-xs font-urdu font-bold border ${plot.tagColor}`}>
                    {plot.tagUrdu}
                  </span>
                  <span className="text-xs font-bold text-slate-500 font-mono bg-slate-100 px-2.5 py-1 rounded-lg">
                    {plot.sizeEnglish}
                  </span>
                </div>

                {/* Plot Urdu Title */}
                <div>
                  <h3 className="font-urdu text-3xl font-bold text-slate-900 leading-tight group-hover:text-emerald-800 transition-colors">
                    {plot.titleUrdu}
                  </h3>
                  <p className="text-xs text-slate-500 font-sans mt-0.5">
                    Lahore Union Green • 3-Year Flexible Installment Plan
                  </p>
                </div>

                {/* Price Breakdown Box */}
                <div className="bg-slate-950 text-white rounded-2xl p-5 space-y-3 shadow-inner">
                  {/* Total Price */}
                  <div className="flex justify-between items-baseline border-b border-slate-800 pb-2.5">
                    <span className="font-urdu text-lg text-slate-400">کل قیمت</span>
                    <span className="text-xl font-extrabold text-amber-400 font-mono">
                      PKR {plot.totalPrice}
                    </span>
                  </div>

                  {/* Down Payment */}
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-urdu text-base text-slate-300">ڈاؤن پیمنٹ (بُکنگ)</span>
                    <span className="text-emerald-400 font-bold font-mono text-sm">
                      PKR {plot.downPayment}
                    </span>
                  </div>

                  {/* Monthly Installment */}
                  <div className="flex justify-between items-baseline text-xs">
                    <span className="font-urdu text-base text-slate-300">ماہانہ قسط</span>
                    <span className="text-white font-bold font-mono text-sm">
                      PKR {plot.monthlyInstallment}
                    </span>
                  </div>
                </div>

                {/* Key Benefits */}
                <div className="space-y-2 text-xs text-slate-600 font-sans pt-1">
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>LDA Approved Location near NFC Society</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                    <span>Direct allotment with legal title verification</span>
                  </div>
                </div>

              </div>

              {/* Card Footer CTA Button */}
              <div className="p-6 sm:p-7 bg-slate-50 border-t border-slate-100">
                <a
                  href={getWhatsAppLink(plot)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-full flex items-center justify-center gap-2 py-3.5 px-4 rounded-2xl bg-emerald-700 hover:bg-emerald-800 text-white font-bold transition-all shadow-md group-hover:shadow-lg"
                >
                  <MessageCircle className="w-4 h-4 fill-white/20" />
                  <span className="font-urdu text-xl">اس پلاٹ کی تفصیلات لیں</span>
                  <ArrowUpRight className="w-4 h-4 opacity-80" />
                </a>
              </div>

            </div>
          ))}
        </div>

        {/* Custom Inquiry CTA Banner */}
        <div className="mt-16 bg-gradient-to-r from-slate-950 via-emerald-950 to-slate-950 text-white rounded-3xl p-8 sm:p-10 border border-emerald-600/40 shadow-2xl flex flex-col lg:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center lg:text-left">
            <h3 className="font-urdu text-3xl font-bold text-amber-400 flex items-center justify-center lg:justify-start gap-2">
              <Building className="w-7 h-7 text-amber-400" />
              <span>کیا آپ کو کورنر یا مین بلیوارڈ پلاٹ کی ضرورت ہے؟</span>
            </h3>
            <p className="text-slate-300 text-sm max-w-2xl font-sans">
              حافظ احمد رضا صاحب کے پاس لاہور یونین گرین کے مخصوص کورنر پلاٹس، 80 فٹ مین بلیوارڈ کمرشل اور بہترین لوکیشن کی لائیو انوینٹری دستیاب ہے۔
            </p>
          </div>

          <a
            href="https://wa.me/923001393020?text=Assalam-o-Alaikum%20Hafiz%20Ahmad%20Raza%20Sahib!%20I%20want%20information%20regarding%20corner%2Fmain%20boulevard%20plots%20in%20Lahore%20Union%20Green."
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-8 py-4 rounded-2xl bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold text-sm shadow-xl shadow-amber-500/20 transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-5 h-5 fill-slate-950" />
            <span className="font-urdu text-xl">حافظ احمد رضا سے رابطہ کریں</span>
          </a>
        </div>

      </div>
    </section>
  );
}
