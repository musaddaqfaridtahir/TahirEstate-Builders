"use client";

import React, { useState } from "react";
import { ChevronDown, HelpCircle, ExternalLink } from "lucide-react";
import { UNION_TOWN_FAQS } from "@/data/unionTownData";

export default function FAQSection() {
  const [openIdx, setOpenIdx] = useState<number | null>(0);

  const faqSchema = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: UNION_TOWN_FAQS.map((item) => ({
      "@type": "Question",
      name: item.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.a,
      },
    })),
  };

  return (
    <section
      id="faq"
      className="scroll-mt-24 py-20 bg-white relative border-b border-ivory-200"
    >
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center space-y-3 mb-12">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#0B0D10] text-gold-300 border border-gold-500/40 text-xs font-bold tracking-wider uppercase">
            <HelpCircle className="w-4 h-4 text-gold-400" />
            <span>Investor &amp; Buyer Questions</span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl font-bold text-navy-950">
            Frequently Asked Questions — Union Town Lahore
          </h2>
        </div>

        <div className="space-y-3.5">
          {UNION_TOWN_FAQS.map((item, idx) => {
            const isOpen = openIdx === idx;
            return (
              <div
                key={item.q}
                className={`rounded-2xl border transition-colors ${
                  isOpen
                    ? "bg-ivory-50 border-gold-500/60 shadow-sm"
                    : "bg-white border-ivory-200 hover:border-gold-400/60"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIdx(isOpen ? null : idx)}
                  aria-expanded={isOpen}
                  className="w-full px-6 py-5 text-left flex items-center justify-between gap-4"
                >
                  <span className="text-sm sm:text-base font-extrabold text-navy-950">
                    {item.q}
                  </span>
                  <ChevronDown
                    className={`w-5 h-5 text-gold-700 shrink-0 transition-transform duration-200 ${
                      isOpen ? "rotate-180" : ""
                    }`}
                  />
                </button>

                {isOpen && (
                  <div className="px-6 pb-5 text-sm text-slate-600 leading-relaxed border-t border-ivory-200/80 pt-3.5 space-y-3">
                    <p>{item.a}</p>
                    {item.externalLink && (
                      <a
                        href={item.externalLink.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-extrabold text-navy-950 hover:text-gold-700 underline decoration-gold-600/60 underline-offset-4"
                      >
                        <span>{item.externalLink.label}</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
