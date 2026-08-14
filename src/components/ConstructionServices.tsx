"use client";

import React from "react";
import { Hammer, Building2, Paintbrush, Ruler, ShieldCheck, MessageCircle, ArrowRight } from "lucide-react";

export default function ConstructionServices() {
  const whatsappUrl =
    "https://wa.me/923001393020?text=Assalam-o-Alaikum%20Hafiz%20Ahmad%20Raza%20Sahib!%20I%20want%20information%20regarding%20Tahir%20Brothers%20house%20construction%20services.";

  const services = [
    {
      icon: Hammer,
      title: "Grey Structure Construction",
      tagline: "A+ Quality Bricks, Grade 60 Steel & Premium Cement",
      desc: "Complete foundation, columns, slab pouring, brickwork, plumbing, and electrical piping using top-grade material.",
      rate: "From PKR 2,100 / Sq Ft",
    },
    {
      icon: Paintbrush,
      title: "Complete Turnkey Finishing",
      tagline: "Executive Luxury Interiors & Custom Finishes",
      desc: "Imported tiles, solid wood doors, modular kitchen cabinets, ceiling design, sanitary fittings, and premium paint finishes.",
      rate: "From PKR 3,900 / Sq Ft",
    },
    {
      icon: Ruler,
      title: "3D Architectural & Floor Design",
      tagline: "Custom Elevation & Floor Plan Layouts",
      desc: "LDA-approved floor plans, modern 3D front elevations, structural engineering drawings, and interior layout planning.",
      rate: "Complementary with Construction",
    },
    {
      icon: Building2,
      title: "Commercial Plaza Construction",
      tagline: "Multi-Story Commercial Developments",
      desc: "Robust structural planning, basement excavation, commercial lifts, and high-durability commercial building construction.",
      rate: "Customized Proposal",
    },
  ];

  return (
    <section id="construction" className="py-20 bg-slate-900 text-white relative border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-900/80 border border-emerald-500/40 text-emerald-300 text-xs font-bold">
            <Hammer className="w-4 h-4 text-emerald-400" />
            <span>Tahir Brothers Builders Division</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight">
            Turnkey <span className="text-emerald-400">House & Plaza Construction</span>
          </h2>
          <p className="text-slate-400 text-sm sm:text-base">
            From plot possession in Lahore Union Green to key handover, Tahir Brothers Builders delivers premium structural quality with 100% material transparency.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, idx) => {
            const IconComp = service.icon;
            return (
              <div
                key={idx}
                className="bg-slate-800/80 border border-slate-700/80 rounded-2xl p-6 sm:p-8 hover:border-emerald-500/50 transition-all duration-300 flex flex-col justify-between space-y-6 shadow-xl"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="w-12 h-12 rounded-xl bg-emerald-900/60 border border-emerald-500/30 flex items-center justify-center text-emerald-400">
                      <IconComp className="w-6 h-6" />
                    </div>
                    <span className="text-xs font-bold text-amber-400 bg-amber-500/10 px-3 py-1 rounded-full border border-amber-500/30">
                      {service.rate}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-extrabold text-white">
                      {service.title}
                    </h3>
                    <p className="text-xs font-semibold text-emerald-400 mt-0.5">
                      {service.tagline}
                    </p>
                  </div>

                  <p className="text-sm text-slate-300 leading-relaxed">
                    {service.desc}
                  </p>
                </div>

                <div className="pt-4 border-t border-slate-700/80 flex items-center justify-between text-xs">
                  <span className="text-slate-400 flex items-center gap-1">
                    <ShieldCheck className="w-4 h-4 text-emerald-400" />
                    Material Guarantee Included
                  </span>

                  <a
                    href={whatsappUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-emerald-400 hover:text-emerald-300 font-bold"
                  >
                    <span>Get Cost Quote</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </a>
                </div>
              </div>
            );
          })}
        </div>

        {/* Construction Estimate Banner */}
        <div className="mt-16 bg-gradient-to-r from-amber-500 via-amber-600 to-emerald-700 rounded-2xl p-8 text-slate-950 font-sans shadow-2xl flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-2xl font-extrabold text-slate-950">
              Planning to Build a 5 Marla or 10 Marla House in Lahore Union Green?
            </h3>
            <p className="text-slate-900 font-medium text-sm max-w-xl">
              Get a detailed material breakdown and free 3D front elevation design consultation with Hafiz Ahmad Raza and Tahir Brothers engineering team.
            </p>
          </div>

          <a
            href={whatsappUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 px-6 py-3.5 rounded-xl bg-slate-950 hover:bg-slate-900 text-white font-extrabold text-sm shadow-xl transition-all flex items-center gap-2"
          >
            <MessageCircle className="w-4 h-4 fill-white/20" />
            <span>Consult House Construction</span>
          </a>
        </div>

      </div>
    </section>
  );
}
