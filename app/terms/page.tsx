import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Terms of Service',
  description:
    'Terms of Service governing Web Development and B2B Lead Generation & Data Research engagements with Kelvyra.',
  alternates: {
    canonical: '/terms',
  },
  openGraph: {
    title: 'Terms of Service | Kelvyra',
    description:
      'Engagement terms, intellectual property rights, and delivery standards for Kelvyra.',
    url: '/terms',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Terms of Service | Kelvyra',
    description:
      'Engagement terms, intellectual property rights, and delivery standards for Kelvyra.',
    images: ['/logo.png'],
  },
};

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-[#070B14]">
      <section className="agency-hero pt-32 pb-14 md:pt-40 md:pb-16">
        <div className="site-container relative z-10 max-w-3xl">
          <span className="agency-eyebrow mb-4">Legal</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-2 tracking-tight">
            Terms of Service
          </h1>
          <p className="text-xs font-mono text-[#64748B]">
            Effective Date: December 2026 &bull; Kelvyra, Lucknow, Uttar Pradesh, India
          </p>
        </div>
      </section>
      <div className="site-container max-w-3xl py-14 pb-24">

        <div className="space-y-8 text-sm text-[#94A3B8] leading-relaxed">
          <section className="bg-[#111827] p-6 rounded-xl border border-[#1F2937]">
            <h2 className="text-base font-bold text-white mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing this website or engaging Kelvyra for Web Development, custom web applications, or B2B Lead Generation &amp; Data Research services, you agree to comply with these Terms of Service and applicable laws.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">2. Scope of Services &amp; Engagement</h2>
            <p className="mb-2">
              All client engagements are governed by a written Statement of Work (SOW) or proposal defining deliverables, volume, acceptance criteria, timelines, and payment schedules.
            </p>
            <p>
              Inquiries submitted via our website constitute exploratory requests and do not create a binding contractual obligation until formally approved in writing by both parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">3. Intellectual Property Rights</h2>
            <p className="mb-2">
              Unless explicitly stated otherwise in your executed Statement of Work:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li><strong>Client Deliverables:</strong> Upon settlement of all agreed project fees, custom source code, UI assets, and commissioned B2B research sheets created exclusively for your engagement transfer to your organization.</li>
              <li><strong>Agency Foundations:</strong> Kelvyra retains ownership of its proprietary internal workflows, reusable utility libraries, and research methodologies.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">4. Quality Assurance &amp; Support</h2>
            <p>
              Web engineering deliverables are tested against modern performance, responsiveness, and security baselines, including a 30-day post-launch defect remediation window covering agreed specifications. B2B data research deliverables undergo multi-step validation and formatting checks prior to handoff.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">5. Confidentiality &amp; Governing Law</h2>
            <p className="mb-2">
              Both parties agree to treat non-public business, technical, and prospect information shared during an engagement as strictly confidential.
            </p>
            <p>
              These terms are governed by the laws of Uttar Pradesh, India. For questions regarding these terms, contact{' '}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#06B6D4] underline">
                {SITE_CONFIG.contact.email}
              </a>
              .
            </p>
          </section>
        </div>

        <div className="mt-12 pt-8 border-t border-[#1F2937]">
          <Link href="/" className="text-sm font-semibold text-[#06B6D4] hover:underline">
            &larr; Return to Kelvyra Home
          </Link>
        </div>
      </div>
    </div>
  );
}
