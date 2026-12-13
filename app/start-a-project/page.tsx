import React from 'react';
import type { Metadata } from 'next';
import { ShieldCheck, Clock, Lock } from 'lucide-react';
import LeadIntakeForm from '@/components/LeadIntakeForm';

export const metadata: Metadata = {
  title: 'Start a Project — Web Development & B2B Lead Generation',
  description:
    'Submit your Web Development or B2B Lead Generation requirements through our structured intake form. Receive a custom project scope and timeline within 24 business hours.',
  openGraph: {
    title: 'Start a Project — Kelvyra',
    description:
      'Submit your Web Development or B2B Lead Generation requirements for a custom-scoped proposal within 24 business hours.',
    type: 'website',
  },
};

export default function StartAProjectPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        {/* Page Header */}
        <div className="max-w-2xl mx-auto text-center mb-12">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#111827] border border-[#1F2937] text-xs font-semibold text-[#06B6D4] mb-4">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
            <span>Structured Intake Engine</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-4">
            Start Your Project
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Tell us about your Web Development or B2B Lead Generation requirements, timeline, and scope. Every submission is reviewed to deliver a custom project-based proposal.
          </p>

          {/* SLA Guarantees */}
          <div className="flex flex-wrap items-center justify-center gap-6 mt-6 text-xs text-[#64748B]">
            <span className="flex items-center gap-1.5">
              <Clock className="w-3.5 h-3.5 text-[#06B6D4]" />
              24-Hour Scope Assessment
            </span>
            <span className="flex items-center gap-1.5">
              <Lock className="w-3.5 h-3.5 text-[#10B981]" />
              Strict Confidentiality &amp; NDA
            </span>
            <span className="flex items-center gap-1.5">
              <ShieldCheck className="w-3.5 h-3.5 text-[#06B6D4]" />
              Zero Automated Spam
            </span>
          </div>
        </div>

        {/* Lead Intake Multi-step Form */}
        <LeadIntakeForm />

        {/* What Happens Next Card */}
        <div className="max-w-3xl mx-auto mt-16 bg-[#0E1526] border border-[#1F2937] rounded-xl p-6 sm:p-8">
          <h3 className="text-lg font-bold text-white mb-4">What happens after you submit?</h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#94A3B8]">
            <div>
              <span className="font-bold text-white block mb-1 text-sm">1. Intake &amp; Triage</span>
              <p className="leading-relaxed">
                Our engineering team reviews your scope against our active sprints and architectural standards.
              </p>
            </div>
            <div>
              <span className="font-bold text-white block mb-1 text-sm">2. Scoping Assessment</span>
              <p className="leading-relaxed">
                We prepare a direct recommendation detailing architecture, delivery phases, and milestone estimates.
              </p>
            </div>
            <div>
              <span className="font-bold text-white block mb-1 text-sm">3. Scope Confirmation</span>
              <p className="leading-relaxed">
                We finalize requirements, milestones, and deliverables directly via email and your project board.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
