import React from 'react';
import { SITE_CONFIG } from '@/lib/config/site';
import { CheckCircle2 } from 'lucide-react';

export default function ProcessSection() {
  return (
    <section id="process" className="py-20 bg-[#070A11] border-y border-[#1F2937]">
      <div className="site-container">
        <div className="max-w-2xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Engineering Methodology
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-4">
            How We Build Your Growth System
          </h2>
          <p className="text-base text-[#94A3B8] leading-relaxed">
            A disciplined, four-stage development cycle designed to eliminate bottlenecks, maintain code craftsmanship, and ensure predictable production deployments.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {SITE_CONFIG.process.map(phase => (
            <div
              key={phase.step}
              className="bg-[#0B0F19] border border-[#1F2937] rounded-xl p-6 relative flex flex-col justify-between hover:border-[#374151] transition-colors"
            >
              <div>
                <div className="flex items-center justify-between mb-4">
                  <span className="text-2xl font-black text-[#06B6D4] font-mono">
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
