import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy — Kelvyra',
  description: 'Kelvyra Privacy Policy detailing data collection, storage standards, and protection policies.',
};

export default function PrivacyPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container max-w-3xl">
        <h1 className="text-3xl sm:text-4xl font-extrabold text-white mb-2">Privacy Policy</h1>
        <p className="text-xs font-mono text-[#64748B] mb-6">
          Last Updated: September 2026 &bull; Kelvyra Studio, Lucknow, India
        </p>

        {/* Legal Review Note */}
        <div className="mb-8 p-4 rounded-xl bg-[#182030] border border-[#2D3B55] text-xs text-[#93C5FD]">
          <span className="font-bold text-white block mb-1">Internal Documentation Notice</span>
          This document is a preliminary draft template and requires professional legal review before commercial launch or formal legal execution.
        </div>

        <div className="space-y-8 text-sm text-[#94A3B8] leading-relaxed">
          <section className="bg-[#111827] p-6 rounded-xl border border-[#1F2937]">
            <h2 className="text-base font-bold text-white mb-3">1. Executive Commitment</h2>
            <p>
              Kelvyra (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the studio&rdquo;) respects your privacy and is committed to protecting the corporate and personal data you provide. We operate an honest, engineering-first practice based in Lucknow, Uttar Pradesh, India. We do not sell, trade, or monetize client inquiry data.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">2. Information We Collect</h2>
            <p className="mb-3">
              When you submit a project inquiry through our Start a Project form or Quick Contact workflow, we collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li>Contact details: Full Name, Corporate Email Address, Phone/WhatsApp (if provided).</li>
              <li>Company details: Company/Organization name, Existing website URL (if provided).</li>
              <li>Project scope: Desired services, estimated budget range, target delivery timeline, and technical requirements.</li>
              <li>Technical metadata: IP address for rate-limiting, browser user-agent for display responsiveness, and submission timestamps.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">3. How We Use Your Information</h2>
            <p className="mb-2">Your information is used exclusively to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li>Evaluate project viability and compute deterministic fit scores.</li>
              <li>Draft tailored architectural proposals, milestone schedules, and budget estimates.</li>
              <li>Dispatch transactional confirmation emails and technical updates regarding your inquiry.</li>
              <li>Protect our systems from distributed denial-of-service (DDoS) and automated form spam.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">4. Data Storage &amp; Third-Party Services</h2>
            <p className="mb-3">
              We leverage enterprise-grade cloud infrastructure with encrypted transit and resting encryption:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li><strong>Supabase PostgreSQL:</strong> Secure database storage with Row-Level Security (RLS) policies.</li>
              <li><strong>Resend:</strong> Secure transactional email dispatch for administrative alerts and prospect receipts.</li>
              <li><strong>Vercel:</strong> Edge hosting with strict HTTP security headers and SSL/TLS termination.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">5. Your Rights &amp; Contact</h2>
            <p>
              You may request a copy of your stored submission data or request the deletion of your inquiry records at any time by contacting us directly at{' '}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#06B6D4] underline">
                {SITE_CONFIG.contact.email}
              </a>
              . Requests are honored within 48 business hours.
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
