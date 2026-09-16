"use client";

import React, { useState } from "react";
import { Calculator, ShieldCheck, MessageCircle, ArrowRight, CheckCircle2 } from "lucide-react";

export default function InstallmentCalculator() {
  const [selectedPlotPrice, setSelectedPlotPrice] = useState<number>(2100000); // Default 5 Marla (21 Lacs)
  const [selectedPlotName, setSelectedPlotName] = useState<string>("5 Marla Residential Plot");
  const [downPayment, setDownPayment] = useState<number>(350000); // Default 350,000 PKR
  const [durationYears, setDurationYears] = useState<number>(3); // Default 3 Years

  const plotOptions = [
    { name: "3 Marla Residential (PKR 1.35M)", price: 1350000, defaultDown: 250000 },
    { name: "5 Marla Residential (PKR 2.10M)", price: 2100000, defaultDown: 350000 },
    { name: "10 Marla Residential (PKR 3.80M)", price: 3800000, defaultDown: 600000 },
    { name: "1 Kanal Luxury (PKR 7.00M)", price: 7000000, defaultDown: 1000000 },
    { name: "2 Marla Commercial (PKR 3.20M)", price: 3200000, defaultDown: 550000 },
  ];

  const handlePlotSelect = (opt: typeof plotOptions[0]) => {
    setSelectedPlotPrice(opt.price);
    setSelectedPlotName(opt.name);
    setDownPayment(opt.defaultDown);
  };

  const totalMonths = durationYears * 12;
  const remainingBalance = Math.max(0, selectedPlotPrice - downPayment);
  const monthlyInstallment = Math.round(remainingBalance / totalMonths);

  const formatPKR = (num: number) => {
    return "PKR " + num.toLocaleString("en-PK");
  };

  const getWhatsAppLockLink = () => {
    const text = encodeURIComponent(
      `Assalam-o-Alaikum Hafiz Ahmad Raza Sahib!\nI calculated a custom installment plan for Lahore Union Green:\n` +
        `- Selected Plot: ${selectedPlotName}\n` +
        `- Total Price: ${formatPKR(selectedPlotPrice)}\n` +
        `- Down Payment: ${formatPKR(downPayment)}\n` +
        `- Remaining Balance: ${formatPKR(remainingBalance)}\n` +
        `- Duration: ${durationYears} Years (${totalMonths} Months)\n` +
        `- Monthly Installment: ${formatPKR(monthlyInstallment)} / Month\n` +
        `Please lock this payment schedule for me.`
    );
    return `https://wa.me/923001393020?text=${text}`;
  };

  return (
    <section id="calculator" className="py-20 bg-slate-950 text-white relative border-y border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-12 space-y-3">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-500/20 border border-amber-500/40 text-amber-300 text-xs font-bold">
            <Calculator className="w-4 h-4 text-amber-400" />
            <span>Interactive Financial Tool</span>
          </div>

          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-amber-400 tracking-tight leading-tight">
            Lahore Union Green – Live Installment Calculator
          </h2>

          <p className="text-slate-300 text-sm sm:text-base font-sans">
            Calculate your custom down payment, remaining balance, and exact monthly installment schedule in real-time.
          </p>
        </div>

        {/* Calculator Main Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          
          {/* Controls Column */}
          <div className="lg:col-span-6 bg-slate-900/90 border border-slate-800 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl backdrop-blur-xl">
            
            {/* Step 1: Select Plot Category */}
            <div>
              <label className="block text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
                1. Select Plot Size & Total Price
              </label>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {plotOptions.map((opt, idx) => (
                  <button
                    key={idx}
                    onClick={() => handlePlotSelect(opt)}
                    className={`p-3 rounded-2xl text-xs sm:text-sm font-bold transition-all border text-left flex items-center justify-between ${
                      selectedPlotPrice === opt.price
                        ? "bg-emerald-700 border-emerald-500 text-white shadow-lg"
                        : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span>{opt.name}</span>
                    {selectedPlotPrice === opt.price && (
                      <CheckCircle2 className="w-4 h-4 text-amber-300 shrink-0" />
                    )}
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Down Payment Slider */}
            <div>
              <div className="flex justify-between items-center mb-2">
                <label className="text-sm font-bold text-amber-400 uppercase tracking-wider">
                  2. Down Payment (PKR 200K - 1M)
                </label>
                <span className="text-base font-bold text-emerald-400 font-mono">
                  {formatPKR(downPayment)}
                </span>
              </div>

              <input
                type="range"
                min="200000"
                max="1000000"
                step="25000"
                value={downPayment}
                onChange={(e) => setDownPayment(Number(e.target.value))}
                className="w-full h-3 bg-slate-950 rounded-lg appearance-none cursor-pointer accent-emerald-500 border border-slate-800"
              />

              <div className="flex justify-between text-xs text-slate-400 font-mono mt-1.5">
                <span>PKR 200,000 (Min)</span>
                <span>PKR 600,000</span>
                <span>PKR 1,000,000 (Max)</span>
              </div>
            </div>

            {/* Step 3: Duration Selector */}
            <div>
              <label className="block text-sm font-bold text-amber-400 uppercase tracking-wider mb-2">
                3. Select Installment Duration (2, 3, or 4 Years)
              </label>
              <div className="grid grid-cols-3 gap-3">
                {[2, 3, 4].map((years) => (
                  <button
                    key={years}
                    onClick={() => setDurationYears(years)}
                    className={`py-3 px-3 rounded-2xl text-center font-bold transition-all border ${
                      durationYears === years
                        ? "bg-amber-500 border-amber-400 text-slate-950 shadow-md"
                        : "bg-slate-950 border-slate-800 text-slate-300 hover:bg-slate-800"
                    }`}
                  >
                    <span className="text-lg font-extrabold block">{years} Years</span>
                    <span className="text-[11px] font-sans opacity-80 block font-mono">
                      ({years * 12} Months)
                    </span>
                  </button>
                ))}
              </div>
            </div>

          </div>

          {/* Real-Time Results Column */}
          <div className="lg:col-span-6 bg-gradient-to-br from-slate-950 via-slate-900 to-emerald-950 border border-emerald-500/40 rounded-3xl p-6 sm:p-8 space-y-6 shadow-2xl">
            
            <div className="border-b border-slate-800 pb-4">
              <span className="text-xs text-amber-400 font-bold uppercase tracking-wider block">
                Calculated Plan Summary
              </span>
              <h3 className="text-2xl font-extrabold text-white mt-1">
                {selectedPlotName}
              </h3>
            </div>

            {/* Calculated Metrics Cards */}
            <div className="space-y-4">
              
              <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 flex justify-between items-center">
                <span className="text-sm font-medium text-slate-300">Total Plot Price</span>
                <span className="text-xl font-extrabold text-white font-mono">
                  {formatPKR(selectedPlotPrice)}
                </span>
              </div>

              <div className="bg-emerald-950/80 p-4 rounded-2xl border border-emerald-500/40 flex justify-between items-center">
                <span className="text-sm font-medium text-emerald-300">Selected Down Payment</span>
                <span className="text-xl font-extrabold text-emerald-400 font-mono">
                  {formatPKR(downPayment)}
                </span>
              </div>

              <div className="bg-slate-900/90 p-4 rounded-2xl border border-slate-800 flex justify-between items-center">
                <span className="text-sm font-medium text-slate-300">Remaining Balance</span>
                <span className="text-xl font-extrabold text-amber-400 font-mono">
                  {formatPKR(remainingBalance)}
                </span>
              </div>

              {/* Monthly Installment Highlight Box */}
              <div className="bg-gradient-to-r from-amber-500 to-amber-600 p-6 rounded-2xl text-slate-950 shadow-xl space-y-1">
                <span className="text-xs font-bold uppercase tracking-wider block">
                  Estimated Monthly Installment ({totalMonths} Months)
                </span>
                <span className="text-3xl sm:text-4xl font-black font-mono block">
                  {formatPKR(monthlyInstallment)} / Month
                </span>
              </div>

            </div>

            {/* WhatsApp Lock Action Button */}
            <div className="pt-2">
              <a
                href={getWhatsAppLockLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full flex items-center justify-center gap-2 py-4 px-6 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold transition-all shadow-xl hover:scale-[1.02] border border-emerald-400/40 text-sm"
              >
                <MessageCircle className="w-5 h-5 fill-white/20" />
                <span>Lock This Plan on WhatsApp</span>
              </a>
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
