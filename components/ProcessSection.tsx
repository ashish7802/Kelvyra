'use client';

import React, { useState } from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { CheckCircle2, Code2, Database } from 'lucide-react';

type ProcessTab = 'web-development' | 'lead-generation';

export default function ProcessSection() {
  const [activeTab, setActiveTab] = useState<ProcessTab>('web-development');

  const isWeb = activeTab === 'web-development';
  const steps = isWeb ? SITE_CONFIG.webProcess : SITE_CONFIG.leadGenProcess;

  return (
    <section id="process" className="section-band py-24">
      <div className="site-container">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <span className="agency-eyebrow">
            Delivery Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-4 tracking-tight">
            How Each Service Is Delivered
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Switch between our dedicated workflows for Web Development and B2B Lead Generation &amp; Data Research.
          </p>
        </div>

        {/* Service Process Toggle */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Service Delivery Process"
            className="inline-flex flex-wrap justify-center gap-1.5 p-1.5 rounded-full bg-[#070B14] border border-white/[0.1]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isWeb}
              onClick={() => setActiveTab('web-development')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                isWeb
                  ? 'bg-gradient-to-r from-[#06B6D4] to-[#0284C7] text-white shadow-lg shadow-[#06B6D4]/25'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Code2 className="w-4 h-4" />
              <span>Web Development Process</span>
            </button>
            <button
              type="button"
              role="tab"
              aria-selected={!isWeb}
              onClick={() => setActiveTab('lead-generation')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                !isWeb
                  ? 'bg-gradient-to-r from-[#10B981] to-[#059669] text-white shadow-lg shadow-[#10B981]/25'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>B2B Lead Generation Process</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {steps.map(phase => (
            <div
              key={`${activeTab}-${phase.step}`}
              className="card-studio relative flex flex-col justify-between overflow-hidden"
            >
              <div
                className={`absolute inset-x-0 top-0 h-[2px] opacity-60 ${
                  isWeb
                    ? 'bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent'
                    : 'bg-gradient-to-r from-transparent via-[#10B981] to-transparent'
                }`}
              />
              <div>
                <div className="flex items-center justify-between mb-5">
                  <span
                    className={`font-mono text-xs font-bold px-2.5 py-1 rounded-md border ${
                      isWeb
                        ? 'text-[#22D3EE] bg-[#06B6D4]/10 border-[#06B6D4]/25'
                        : 'text-[#34D399] bg-[#10B981]/10 border-[#10B981]/25'
                    }`}
                  >
                    PHASE {phase.step}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{phase.title}</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                  {phase.description}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06] space-y-2">
                <span className="text-[10px] font-mono font-semibold text-[#CBD5E1] uppercase tracking-widest block mb-1.5">
                  Outputs
                </span>
                {phase.deliverables.map((d, idx) => (
                  <div key={idx} className="flex items-start gap-2 text-xs text-[#CBD5E1]/90">
                    <CheckCircle2
                      className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                        isWeb ? 'text-[#22D3EE]' : 'text-[#34D399]'
                      }`}
                    />
                    <span>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
