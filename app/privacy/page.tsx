import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Privacy Policy',
  description:
    'Kelvyra Privacy Policy detailing how we collect, protect, and process inquiry and project data across our Web Development and B2B Lead Generation agency.',
  alternates: {
    canonical: '/privacy',
  },
  openGraph: {
    title: 'Privacy Policy | Kelvyra',
    description: 'Data collection, security standards, and privacy commitments of Kelvyra.',
    url: '/privacy',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Privacy Policy | Kelvyra',
    description: 'Data collection, security standards, and privacy commitments of Kelvyra.',
    images: ['/logo.png'],
  },
};

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-[#070B14]">
      <section className="agency-hero pt-32 pb-14 md:pt-40 md:pb-16">
        <div className="site-container relative z-10 max-w-3xl">
          <span className="agency-eyebrow mb-4">Legal</span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white mt-3 mb-2 tracking-tight">
            Privacy Policy
          </h1>
          <p className="text-xs font-mono text-[#64748B]">
            Effective Date: December 2026 &bull; Kelvyra, Lucknow, Uttar Pradesh, India
          </p>
        </div>
      </section>
      <div className="site-container max-w-3xl py-14 pb-24">

        <div className="space-y-8 text-sm text-[#94A3B8] leading-relaxed">
          <section className="bg-[#111827] p-6 rounded-xl border border-[#1F2937]">
            <h2 className="text-base font-bold text-white mb-3">1. Our Commitment to Data Privacy</h2>
            <p>
              Kelvyra (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;the agency&rdquo;) respects your privacy and is committed to protecting the business and personal information you share with us. Headquartered in Lucknow, Uttar Pradesh, India, we operate strictly for B2B client engagements and never sell, rent, or trade inquiry data to third parties.
            </p>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">2. Information We Collect</h2>
            <p className="mb-3">
              When you submit a project inquiry through our website forms or contact us via email, we may collect:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li>Contact details: Full name, business email address, and phone/WhatsApp number (if provided).</li>
              <li>Organization details: Company name, role, and existing website domain (if provided).</li>
              <li>Engagement scope: Requested services, Ideal Customer Profile criteria, target delivery timeline, and technical requirements.</li>
              <li>Security metadata: IP address for rate-limiting, browser user-agent for diagnostics, and submission timestamps.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">3. How We Use Collected Information</h2>
            <p className="mb-2">Your information is used strictly to:</p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li>Assess project scope, technical feasibility, and service alignment.</li>
              <li>Prepare custom Statements of Work, milestone schedules, and delivery proposals.</li>
              <li>Send transactional confirmations and direct communications regarding your inquiry.</li>
              <li>Safeguard our infrastructure against automated spam, abuse, and security threats.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">4. Infrastructure &amp; Third-Party Processors</h2>
            <p className="mb-3">
              We rely on industry-standard cloud providers enforcing encrypted transport (TLS) and encryption at rest:
            </p>
            <ul className="list-disc pl-5 space-y-1.5 text-xs text-[#CBD5E1]">
              <li><strong>Supabase (PostgreSQL):</strong> Managed database storage protected with Row-Level Security (RLS).</li>
              <li><strong>Resend:</strong> Transactional email delivery for inquiry confirmations and internal notifications.</li>
              <li><strong>Vercel:</strong> Global edge hosting with SSL/TLS termination and hardened HTTP security headers.</li>
            </ul>
          </section>

          <section>
            <h2 className="text-lg font-bold text-white mb-3">5. Data Retention &amp; Your Rights</h2>
            <p>
              We retain inquiry records only as long as necessary to evaluate, execute, or legally support client engagements. You may request access to, correction of, or permanent deletion of your stored data at any time by emailing{' '}
              <a href={`mailto:${SITE_CONFIG.contact.email}`} className="text-[#06B6D4] underline">
                {SITE_CONFIG.contact.email}
              </a>
              . Verified requests are processed within 48 business hours.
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
