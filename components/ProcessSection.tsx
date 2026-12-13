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
    <section id="process" className="py-20 bg-[#070A11] border-y border-[#1F2937]">
      <div className="site-container">
        <div className="max-w-2xl mx-auto text-center mb-10">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Delivery Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-4">
            How Each Service Is Delivered
          </h2>
          <p className="text-base text-[#94A3B8] leading-relaxed">
            Switch between our dedicated workflows for Web Development and B2B Lead Generation &amp; Data Research.
          </p>
        </div>

        {/* Service Process Toggle */}
        <div className="flex justify-center mb-12">
          <div
            role="tablist"
            aria-label="Service Delivery Process"
            className="inline-flex flex-wrap justify-center gap-2 p-1.5 rounded-xl bg-[#0B0F19] border border-[#1F2937]"
          >
            <button
              type="button"
              role="tab"
              aria-selected={isWeb}
              onClick={() => setActiveTab('web-development')}
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                isWeb
                  ? 'bg-[#06B6D4] text-white shadow-md shadow-[#06B6D4]/20'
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
              className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                !isWeb
                  ? 'bg-[#10B981] text-white shadow-md shadow-[#10B981]/20'
                  : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Database className="w-4 h-4" />
              <span>B2B Lead Generation Process</span>
            </button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map(phase => (
            <div
              key={`${activeTab}-${phase.step}`}
              className="bg-[#0B0F19] border border-[#1F2937] rounded-xl p-6 relative flex flex-col justify-between hover:border-[#374151] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span
                    className={`text-2xl font-black font-mono ${
                      isWeb ? 'text-[#06B6D4]' : 'text-[#10B981]'
                    }`}
                  >
                    {phase.step}
                  </span>
                  <span className="text-xs font-semibold text-[#64748B] uppercase tracking-wider">
                    Phase {parseInt(phase.step, 10)}
                  </span>
                </div>

                <h3 className="text-lg font-bold text-white mb-2">{phase.title}</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
                  {phase.description}
                </p>
              </div>

              <div className="pt-4 border-t border-[#1F2937] space-y-2">
                <span className="text-[11px] font-semibold text-[#CBD5E1] uppercase tracking-wider block">
                  Outputs
                </span>
                {phase.deliverables.map((d, idx) => (
                  <div key={idx} className="flex items-start gap-1.5 text-xs text-[#94A3B8]">
                    <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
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
