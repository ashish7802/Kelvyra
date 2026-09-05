import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Services & Technical Capabilities — Kelvyra',
  description:
    'Explore Kelvyra core engineering verticals: high-converting websites, AI lead qualification systems, custom web apps, eCommerce platforms, and maintenance support.',
};

export default function ServicesPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Engineering Capabilities
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Services Built to Drive Growth
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            We don’t build generic brochure sites. Every solution is architected on Next.js, tailored for high search rankings, and integrated directly into lead qualification pipelines.
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {SITE_CONFIG.services.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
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
              <div className="text-xl font-bold text-[#0EA5E9] mb-2 font-mono">0-100</div>
              <h4 className="font-bold text-white mb-1">Lead Scoring</h4>
              <p className="text-xs text-[#94A3B8]">
                Automated deterministic scoring ensures your sales team focuses strictly on high-intent clients.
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
            Have a custom requirement or specialized platform?
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-lg mx-auto mb-6">
            We collaborate with technical founders and growing businesses to architect custom web applications.
          </p>
          <Link href="/start-a-project" className="btn-primary">
            <span>Discuss Your Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
