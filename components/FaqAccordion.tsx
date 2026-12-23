'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  const faqJsonLd = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: SITE_CONFIG.faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };

  return (
    <div className="space-y-3.5 max-w-3xl mx-auto">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd) }}
      />
      {SITE_CONFIG.faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className={`rounded-2xl overflow-hidden border transition-all duration-200 ${
              isOpen
                ? 'bg-gradient-to-b from-[#111A2E] to-[#0C1322] border-[#06B6D4]/35 shadow-[0_12px_32px_-16px_rgba(6,182,212,0.2)]'
                : 'bg-[#0B1120]/80 border-white/[0.08] hover:border-white/[0.18]'
            }`}
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full text-left px-6 py-5 flex items-center justify-between gap-4 cursor-pointer focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              aria-expanded={isOpen}
            >
              <span className="text-sm sm:text-base font-bold text-white pr-2">
                {faq.question}
              </span>
              <span
                className={`w-7 h-7 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                  isOpen
                    ? 'bg-[#06B6D4]/15 border-[#06B6D4]/40 text-[#22D3EE]'
                    : 'bg-white/[0.04] border-white/[0.1] text-[#94A3B8]'
                }`}
              >
                <ChevronDown
                  className={`w-4 h-4 transition-transform duration-200 ${
                    isOpen ? 'rotate-180' : ''
                  }`}
                />
              </span>
            </button>
            {isOpen && (
              <div className="px-6 pb-5 pt-1 text-sm text-[#94A3B8] leading-relaxed border-t border-white/[0.06]">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
