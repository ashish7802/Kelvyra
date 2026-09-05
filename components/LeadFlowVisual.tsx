'use client';

import React, { useState, useEffect } from 'react';
import { CheckCircle2, ShieldCheck, Zap, Activity, Database, Send } from 'lucide-react';

export default function LeadFlowVisual() {
  const [activeStep, setActiveStep] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setActiveStep(prev => (prev + 1) % 4);
    }, 2800);
    return () => clearInterval(interval);
  }, []);

  const stages = [
    {
      id: 0,
      title: '1. High-Intent Traffic',
      icon: Activity,
      label: 'Targeted Inbound',
      desc: 'SEO-ready structure & sub-second page loads capture prospective buyers.',
      tag: '0.6s LCP',
    },
    {
      id: 1,
      title: '2. Smart Intake Capture',
      icon: Zap,
      label: 'Qualification Engine',
      desc: 'Structured inquiry flows collect project scope, budget, and readiness.',
      tag: '0% Drop-off',
    },
    {
      id: 2,
      title: '3. Deterministic Scoring',
      icon: Database,
      label: 'Scoring Algorithm',
      desc: 'Every submission is scored 0–100 with priority routing & AI summaries.',
      tag: 'Real-Time Fit',
    },
    {
      id: 3,
      title: '4. Instant Triage Dispatch',
      icon: Send,
      label: 'Executive Alerts',
      desc: 'Direct dispatch to your inbox and CRM for high-velocity qualification.',
      tag: '< 24h Closing',
    },
  ];

  return (
    <div className="w-full bg-[#0D1322] border border-[#1E293B] rounded-2xl p-6 sm:p-8 shadow-2xl relative overflow-hidden">
      {/* Subtle architectural ambient line */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent opacity-60" />

      {/* Header of the visual */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-6 border-b border-[#1E293B]">
        <div>
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-wider text-[#06B6D4]">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-pulse" />
            Operational Architecture
          </div>
          <h4 className="text-base sm:text-lg font-bold text-white mt-1">
            The Kelvyra Conversion &amp; Lead Engine
          </h4>
        </div>
        <div className="flex items-center gap-2 text-xs text-[#94A3B8] bg-[#111827] px-3 py-1.5 rounded-full border border-[#1F2937]">
          <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
          <span>Deterministic Pipeline</span>
        </div>
      </div>

      {/* 4-Stage Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mt-6">
        {stages.map((stage, idx) => {
          const Icon = stage.icon;
          const isActive = activeStep === idx;

          return (
            <div
              key={stage.id}
              onClick={() => setActiveStep(idx)}
              className={`cursor-pointer rounded-xl p-4 transition-all duration-300 border relative ${
                isActive
                  ? 'bg-[#151D30] border-[#06B6D4] shadow-lg shadow-[#06B6D4]/10 -translate-y-1'
                  : 'bg-[#0E1526] border-[#1F2937] hover:border-[#374151]'
              }`}
            >
              <div className="flex items-center justify-between mb-3">
                <div
                  className={`w-8 h-8 rounded-lg flex items-center justify-center transition-colors ${
                    isActive ? 'bg-[#06B6D4] text-white' : 'bg-[#1E293B] text-[#94A3B8]'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                </div>
                <span
                  className={`text-[11px] font-mono px-2 py-0.5 rounded ${
                    isActive ? 'bg-[#06B6D4]/20 text-[#06B6D4]' : 'bg-[#1E293B] text-[#64748B]'
                  }`}
                >
                  {stage.tag}
                </span>
              </div>

              <h5 className="text-sm font-semibold text-white mb-1">{stage.title}</h5>
              <p className="text-xs text-[#94A3B8] leading-relaxed">{stage.desc}</p>

              {isActive && (
                <div className="mt-3 pt-3 border-t border-[#1E293B] flex items-center gap-1.5 text-[11px] text-[#06B6D4] font-medium">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Active pipeline state</span>
                </div>
              )}
            </div>
          );
        })}
      </div>

      {/* Pipeline Data Preview Bar */}
      <div className="mt-6 bg-[#080C14] border border-[#1F2937] rounded-xl p-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-2.5 h-2.5 rounded-full bg-[#10B981]" />
          <div className="text-xs font-mono text-[#94A3B8]">
            <span className="text-[#F8FAFC] font-semibold">Triage Rule:</span> High Fit (&gt;75) &rarr; Direct Technical Scope within 24h
          </div>
        </div>
        <div className="flex items-center gap-3 text-xs text-[#64748B]">
          <span>Output: Resend + Supabase + Admin Dispatch</span>
        </div>
      </div>
    </div>
  );
}
