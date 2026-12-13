import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'B2B Lead Generation & Data Research',
  description:
    'Verified B2B prospect lists, decision-maker research, contact & company data enrichment, and CRM-ready data cleaning & formatting. Custom project-based delivery by Kelvyra.',
  openGraph: {
    title: 'B2B Lead Generation & Data Research',
    description:
      'Verified B2B prospect lists (Founders, CEOs, Decision-Makers), data cleaning, enrichment, and custom ICP lead research.',
    type: 'website',
  },
};

export default function LeadGenerationPage() {
  const leadGenServices = SITE_CONFIG.services.filter(
    s => s.pillar === 'lead-generation'
  );

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded">
            B2B Lead Generation &amp; Data Research
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Verified B2B Data Built Around Your Ideal Customer Profile
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Stop wasting outbound cycles on bounced emails and stale directories. We research, verify, enrich, and format clean B2B prospect datasets ready for your CRM and sales team.
          </p>
        </div>

        {/* Lead Generation Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-20">
          {leadGenServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Data Verification & Hygiene Standards */}
        <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl p-8 sm:p-12 mb-20">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded">
              Data Quality Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 mb-2">
              Built for Deliverability &amp; CRM Readiness
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Every dataset goes through multi-step verification and normalization before handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#10B981] mb-2 font-mono">ICP Fit</div>
              <h4 className="font-bold text-white mb-1">Targeted Decision-Makers</h4>
              <p className="text-xs text-[#94A3B8]">
                Founders, CEOs, VPs, and department heads matched strictly to your target industry, headcount, and geography.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#06B6D4] mb-2 font-mono">SMTP QA</div>
              <h4 className="font-bold text-white mb-1">Verified Work Emails</h4>
              <p className="text-xs text-[#94A3B8]">
                Syntax, MX, and deliverability checks minimize hard bounces and protect your sending domain reputation.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#0EA5E9] mb-2 font-mono">0 Dupes</div>
              <h4 className="font-bold text-white mb-1">Cleaned &amp; Deduplicated</h4>
              <p className="text-xs text-[#94A3B8]">
                Standardized columns, consistent casing, and duplicate removal ensure frictionless HubSpot, Salesforce, or Pipedrive imports.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-white mb-2 font-mono">Custom</div>
              <h4 className="font-bold text-white mb-1">Project-Based Scope</h4>
              <p className="text-xs text-[#94A3B8]">
                No rigid packages or lock-ins. Every list and enrichment project is scoped to your exact volume and fields.
              </p>
            </div>
          </div>
        </div>

        {/* Standard Deliverable Fields */}
        <div className="bg-[#111827] border border-[#1F2937] rounded-2xl p-8 sm:p-10 mb-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-5">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
                Deliverable Schema
              </span>
              <h2 className="text-2xl font-bold text-white mt-3 mb-3">
                Clean, Structured Columns Ready for Outreach
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed">
                Delivered in Google Sheets, Excel (.xlsx), or clean CSV—formatted to match your CRM import schema or outbound sequencing tool.
              </p>
            </div>
            <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm text-[#E2E8F0]">
              {[
                'First & Last Name',
                'Verified Job Title / Role',
                'Verified Work Email Address',
                'Contact LinkedIn Profile URL',
                'Company Name & Website Domain',
                'Industry & Niche Category',
                'Company Headcount / Size Range',
                'HQ City, State & Country',
              ].map((field, idx) => (
                <div
                  key={idx}
                  className="flex items-center gap-2.5 bg-[#0B0F19] border border-[#1F2937] rounded-lg px-4 py-3"
                >
                  <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0" />
                  <span className="text-xs sm:text-sm font-medium">{field}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Need a custom B2B prospect list or data cleanup?
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-lg mx-auto mb-6">
            Share your Ideal Customer Profile, target roles, or existing spreadsheet requirements via our contact form or email.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?service=B2B%20Lead%20Generation"
              className="btn-primary"
            >
              <span>Request Custom Lead Research</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="btn-secondary"
            >
              <Mail className="w-4 h-4" />
              <span>Email {SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
