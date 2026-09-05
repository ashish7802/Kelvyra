import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';

export const metadata: Metadata = {
  title: 'Terms of Service — Kelvyra',
  description: 'Kelvyra Terms of Service covering service agreements, intellectual property, and delivery standards.',
};

export default function TermsPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">Terms of Service</h1>
        <p className="text-xs font-mono text-[#64748B] mb-6">
          Draft Template &bull; September 2026 &bull; Kelvyra Studio, Lucknow, India
        </p>

        {/* Legal Review Note */}
        <div className="mb-8 p-4 rounded-xl bg-[#182030] border border-[#2D3B55] text-xs text-[#93C5FD]">
          <span className="font-bold text-white block mb-1">Internal Documentation Notice</span>
          This document is a preliminary draft template and requires professional legal review before commercial launch or legal execution.
        </div>

        <div className="space-y-8 text-sm text-[#94A3B8] leading-relaxed">
          <section className="bg-[#111827] p-6 rounded-xl border border-[#1F2937]">
            <h2 className="text-base font-bold text-white mb-3">1. Agreement to Terms</h2>
            <p>
              By accessing the Kelvyra website or engaging our services for custom web development, AI lead systems, or technical consulting, you agree to be bound by these Terms of Service.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">2. Scope of Services &amp; Milestones</h2>
            <p className="mb-2">
              All commercial engagements are executed under formal Statements of Work (SOW) specifying milestones, deliverables, timelines, and payment terms.
            </p>
            <p>
              Submissions through our Start a Project form constitute non-binding exploratory inquiries and do not obligate either party to execute an engagement until a written agreement is formally signed.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">3. Intellectual Property Rights</h2>
            <p className="mb-2">
              Unless otherwise specified in your formal contract:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li><strong>Client IP:</strong> Upon final milestone payment settlement, all custom code, assets, and design files created for your project become your exclusive intellectual property.</li>
              <li><strong>Kelvyra Core:</strong> We retain rights to our underlying scaffolding, open-source utilities, and reusable boilerplate libraries.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">4. Warranties &amp; Code Quality</h2>
            <p>
              We warrant that all delivered code will adhere to contemporary web standards (Core Web Vitals, WCAG accessibility, OWASP security best practices) and function according to agreed technical specifications for a 30-day post-launch warranty window.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">5. Governing Law</h2>
            <p>
              These terms are governed by and construed in accordance with the laws of Uttar Pradesh, India, without regard to its conflict of law provisions.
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
