'use client';

import React, { useState } from 'react';

const faqs = [
  {
    question: 'What frameworks do you prioritize for frontend building?',
    answer: 'We primarily build using React, Next.js (App Router), and TypeScript. This stack guarantees optimized server-side rendering (SSR), static site generation (SSG) options, and secure build checks before deployment.'
  },
  {
    question: 'How do you enforce core web vitals performance scores?',
    answer: 'We run linting routines, execute automated Lighthouse tests on Git commits, enforce asset compressing (next-gen WebP/AVIF images), build modular CSS to avoid layout shifts (CLS), and route payloads through distributed CDN nodes.'
  },
  {
    question: 'Do we own the full intellectual property rights?',
    answer: 'Yes. Once the final contract milestone is cleared, total intellectual property ownership of the codebase, design systems, assets, and infrastructure blueprints is signed over to your company.'
  },
  {
    question: 'Do you offer ongoing cloud hosting maintenance?',
    answer: 'Yes. We offer monthly SLA contracts covering edge middleware configurations, SSL renewal audits, server resource scaling, database backups, and security patching reviews.'
  }
];

export default function FaqSection() {
  const [activeIndex, setActiveIndex] = useState<number | null>(null);

  const toggleFaq = (idx: number) => {
    setActiveIndex(prev => (prev === idx ? null : idx));
  };

  return (
    <div className="faq-layout">
      {faqs.map((faq, idx) => {
        const isActive = activeIndex === idx;
        return (
          <div key={idx} className={`faq-item ${isActive ? 'active' : ''}`}>
            <button 
              onClick={() => toggleFaq(idx)}
              className="faq-trigger" 
              aria-expanded={isActive}
            >
              {faq.question}
              <div className="faq-icon-indicator" aria-hidden="true">
                {isActive ? '−' : '+'}
              </div>
            </button>
            <div 
              className="faq-panel"
              style={{ maxHeight: isActive ? '200px' : '0px', transition: 'max-height 0.4s ease' }}
            >
              <div className="faq-panel-content">
                {faq.answer}
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
