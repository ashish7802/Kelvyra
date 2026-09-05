'use client';

import React, { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';

export default function FaqAccordion() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  const toggle = (idx: number) => {
    setOpenIndex(openIndex === idx ? null : idx);
  };

  return (
    <div className="space-y-3 max-w-3xl mx-auto">
      {SITE_CONFIG.faqs.map((faq, idx) => {
        const isOpen = openIndex === idx;
        return (
          <div
            key={idx}
            className="border border-[#1F2937] rounded-xl overflow-hidden bg-[#0D1322] transition-colors"
          >
            <button
              type="button"
              onClick={() => toggle(idx)}
              className="w-full text-left p-5 flex items-center justify-between gap-4 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
              aria-expanded={isOpen}
            >
              <span className="text-base font-bold text-white pr-2">{faq.question}</span>
              <ChevronDown
                className={`w-5 h-5 text-[#94A3B8] shrink-0 transition-transform duration-200 ${
                  isOpen ? 'rotate-180 text-[#06B6D4]' : ''
                }`}
              />
            </button>
            {isOpen && (
              <div className="px-5 pb-5 pt-1 text-sm text-[#94A3B8] leading-relaxed border-t border-[#1F2937]/50">
                {faq.answer}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}
