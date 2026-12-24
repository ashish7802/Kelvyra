'use client';

import React, { useState, useEffect } from 'react';
import {
  CheckCircle2,
  ShieldCheck,
  Zap,
  Activity,
  Database,
  Send,
  Code2,
  Search,
  FileSpreadsheet,
} from 'lucide-react';

type Track = 'web-development' | 'lead-generation';

const WEB_STAGES = [
  {
    id: 0,
    title: '1. Discovery & Scope',
    icon: Search,
    desc: 'Sitemap architecture, conversion goals, and technical requirements mapped before coding.',
    tag: 'Discovery',
  },
  {
    id: 1,
    title: '2. UI & System Design',
    icon: Code2,
    desc: 'Responsive, accessible layouts and clean component structure tailored to your brand.',
    tag: 'Design',
  },
  {
    id: 2,
    title: '3. Next.js Engineering',
    icon: Zap,
    desc: 'Custom TypeScript builds with fast page loads, SEO metadata, and connected intake forms.',
    tag: 'Build',
  },
  {
    id: 3,
    title: '4. QA & Production Launch',
    icon: Activity,
    desc: 'Cross-device verification, Core Web Vitals checks, and clean deployment to production.',
    tag: 'Launch',
  },
];

const LEAD_STAGES = [
  {
    id: 0,
    title: '1. ICP Definition',
    icon: Search,
    desc: 'Lock in target industries, company headcount, geographies, and decision-maker roles.',
    tag: 'ICP Setup',
  },
  {
    id: 1,
    title: '2. Prospect Research',
    icon: Database,
    desc: 'Manual sourcing of Founders, CEOs, and key decision-makers with LinkedIn & domain matching.',
    tag: 'Extraction',
  },
  {
    id: 2,
    title: '3. Verification & Cleaning',
    icon: ShieldCheck,
    desc: 'Multi-step email syntax/SMTP checks, deduplication, and missing-field enrichment.',
    tag: 'Verified',
  },
  {
    id: 3,
    title: '4. CRM-Ready Delivery',
    icon: FileSpreadsheet,
    desc: 'Standardized CSV, Excel, or Google Sheets formatted for immediate outbound import.',
    tag: 'Delivery',
  },
];

export default function LeadFlowVisual() {
  const [activeTrack, setActiveTrack] = useState<Track>('web-development');
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const isWeb = activeTrack === 'web-development';
  const stages = isWeb ? WEB_STAGES : LEAD_STAGES;

  return (
    <div className="w-full rounded-2xl border border-white/[0.1] bg-gradient-to-b from-[#0E1628]/95 to-[#090F1D]/98 p-6 sm:p-8 shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_28px_64px_-24px_rgba(0,0,0,0.85)] relative overflow-hidden">
      <div
        className={`absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent ${
          isWeb ? 'via-[#22D3EE]' : 'via-[#34D399]'
        } to-transparent opacity-80`}
      />

      {/* Header + Independent Vertical Toggle */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-[#1E293B]">
        <div>
          <div
            className={`flex items-center gap-2 text-xs font-semibold uppercase tracking-wider ${
              isWeb ? 'text-[#06B6D4]' : 'text-[#10B981]'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full animate-pulse ${
                isWeb ? 'bg-[#06B6D4]' : 'bg-[#10B981]'
              }`}
            />
            Independent Service Workflow
          </div>
          <p className="text-base sm:text-lg font-bold text-white mt-1">
            {isWeb ? 'Web Development Pipeline' : 'B2B Lead Generation & Data Pipeline'}
          </p>
        </div>

        <div className="inline-flex items-center gap-1.5 p-1 rounded-xl bg-[#0B0F19] border border-[#1F2937] self-start md:self-auto">
          <button
            type="button"
            onClick={() => {
              setActiveTrack('web-development');
              setActiveStep(0);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              isWeb ? 'bg-[#06B6D4] text-white' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            Web Development
          </button>
          <button
            type="button"
            onClick={() => {
              setActiveTrack('lead-generation');
              setActiveStep(0);
            }}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold transition-colors cursor-pointer ${
              !isWeb ? 'bg-[#10B981] text-white' : 'text-[#94A3B8] hover:text-white'
            }`}
          >
            B2B Lead Generation
          </button>
        </div>
      </div>

      {/* 4-Stage Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-6">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = activeStep === idx;

          return (
            <div
              key={`${activeTrack}-${stage.id}`}
              onClick={() => setActiveStep(idx)}
              className={`cursor-pointer rounded-xl p-4 transition-all duration-300 border relative ${
                isActive
                  ? isWeb
                    ? 'bg-[#151D30] border-[#06B6D4] shadow-lg shadow-[#06B6D4]/10 -translate-y-1'
                    : 'bg-[#11241E] border-[#10B981] shadow-lg shadow-[#10B981]/10 -translate-y-1'
                  : 'bg-[#0E1526] border-[#1F2937] hover:border-[#374151]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    isActive
                      ? isWeb
                        ? 'bg-[#06B6D4] text-white'
                        : 'bg-[#10B981] text-white'
                      : 'bg-[#1E293B] text-[#94A3B8]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                    isActive
                      ? isWeb
                        ? 'bg-[#06B6D4]/20 text-[#06B6D4]'
                        : 'bg-[#10B981]/20 text-[#10B981]'
                      : 'bg-[#1E293B] text-[#64748B]'
                  }`}
                >
                  {stage.tag}
                </span>
              </div>

              <p className="text-sm font-semibold text-white mb-1">{stage.title}</p>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{stage.desc}</p>

              {isActive && (
                <div
                  className={`mt-3 pt-3 border-t border-[#1E293B] flex items-center gap-1.5 text-[11px] font-medium ${
                    isWeb ? 'text-[#06B6D4]' : 'text-[#10B981]'
                  }`}
                >
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Active stage</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Bottom Status Bar */}
      <div className="mt-6 bg-[#080C14] border border-[#1F2937] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <Send className={`w-4 h-4 shrink-0 ${isWeb ? 'text-[#06B6D4]' : 'text-[#10B981]'}`} />
          <div className="text-xs font-mono text-[#94A3B8]">
            <span className="text-[#F8FAFC] font-semibold">Standalone Execution:</span>{' '}
            {isWeb
              ? 'Engage us solely for custom Next.js websites, web applications, or redesigns.'
              : 'Engage us solely for verified B2B prospect lists, data cleaning, and ICP research.'}
          </div>
        </div>
        <div className="text-xs text-[#64748B] shrink-0">Custom Project-Based Delivery</div>
      </div>
    </div>
  );
}
