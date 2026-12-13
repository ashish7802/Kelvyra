import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Services: Web Development & B2B Lead Generation',
  description:
    'Explore Kelvyra’s dual-service capabilities: custom Next.js Web Development, web applications, and B2B Lead Generation & Data Research (verified prospect lists, data cleaning, enrichment, and ICP research).',
  openGraph: {
    title: 'Services: Web Development & B2B Lead Generation',
    description:
      'Custom Web Development and verified B2B Lead Generation & Data Research—scoped around your growth goals.',
    type: 'website',
  },
};

export default function ServicesPage() {
  const webServices = SITE_CONFIG.services.filter(s => s.pillar === 'web-development');
  const leadGenServices = SITE_CONFIG.services.filter(s => s.pillar === 'lead-generation');

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Independent Service Verticals
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Web Development &amp; B2B Lead Generation
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Two specialized practices—custom Web Development and verified B2B Lead Generation &amp; Data Research. Engage either vertical independently based on your immediate goals.
          </p>
        </div>

        {/* Vertical 1: Web Development */}
        <div className="mb-20 bg-[#0D1322]/60 border border-[#1F2937] rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
                Vertical 01 &bull; Web Development
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 mb-2">
                Web Engineering &amp; Conversion Systems
              </h2>
              <p className="text-sm text-[#94A3B8] max-w-2xl">
                Custom Next.js websites, full-stack applications, eCommerce builds, and speed optimization.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/web-development"
                className="btn-secondary text-xs py-2.5 px-4"
              >
                <span>Explore Web Development</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?service=Web%20Development"
                className="btn-primary text-xs py-2.5 px-4"
              >
                <span>Inquire: Web Dev</span>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        {/* Vertical 2: B2B Lead Generation & Data Research */}
        <div className="mb-20 bg-[#0D1322]/60 border border-[#1F2937] rounded-2xl p-6 sm:p-10">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded">
                Vertical 02 &bull; B2B Lead Generation &amp; Data Research
              </span>
              <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 mb-2">
                Verified Prospect Lists &amp; Data Enrichment
              </h2>
              <p className="text-sm text-[#94A3B8] max-w-2xl">
                Targeted decision-maker lists, CRM-ready data cleaning, contact enrichment, and custom ICP research.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/lead-generation"
                className="btn-secondary text-xs py-2.5 px-4"
              >
                <span>Explore Lead Generation</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </Link>
              <Link
                href="/contact?service=B2B%20Lead%20Generation"
                className="btn-primary text-xs py-2.5 px-4"
              >
                <span>Inquire: Lead Gen</span>
              </Link>
            </div>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadGenServices.map(service => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>

        {/* Technical Architecture Standards */}
        <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl p-8 sm:p-12 mb-20">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded">
              Engineering Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 mb-2">
              Our Non-Negotiable Standards
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Every website or system delivered by Kelvyra is engineered against strict quality metrics.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#06B6D4] mb-2 font-mono">&lt; 1.0s</div>
              <h4 className="font-bold text-white mb-1">Core Web Vitals</h4>
              <p className="text-xs text-[#94A3B8]">
                Lightweight bundle optimization and edge caching ensure near-instant page transitions.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#10B981] mb-2 font-mono">100%</div>
              <h4 className="font-bold text-white mb-1">Type Safety</h4>
              <p className="text-xs text-[#94A3B8]">
                Written in strict TypeScript with end-to-end Zod schemas preventing runtime crashes.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#0EA5E9] mb-2 font-mono">Verified</div>
              <h4 className="font-bold text-white mb-1">B2B Data Hygiene</h4>
              <p className="text-xs text-[#94A3B8]">
                Multi-step email validation, deduplication, and CRM-ready formatting ensure high deliverability.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-white mb-2 font-mono">OWASP</div>
              <h4 className="font-bold text-white mb-1">Security Hardened</h4>
              <p className="text-xs text-[#94A3B8]">
                Row-level security, CSP headers, rate-limiting, and sanitized CSV exports prevent vulnerabilities.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Have a custom web project or B2B data requirement?
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-lg mx-auto mb-6">
            Every engagement is custom-scoped around your goals. Reach out via our contact form or email to get started.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              <span>Contact Us</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="btn-secondary">
              <span>Email {SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
