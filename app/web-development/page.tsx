import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Mail } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Web Development & Custom Web Applications',
  description:
    'Custom Next.js websites, conversion-focused business sites, web applications, eCommerce stores, and speed optimization built by Kelvyra.',
  openGraph: {
    title: 'Web Development & Custom Web Applications — Kelvyra',
    description:
      'Fast, SEO-ready websites, custom web applications, eCommerce builds, and ongoing technical maintenance.',
    type: 'website',
  },
};

export default function WebDevelopmentPage() {
  const webServices = SITE_CONFIG.services.filter(
    s => s.pillar === 'web-development'
  );

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Web Development
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Custom Websites &amp; Web Applications Built for Conversion
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            We engineer fast, SEO-ready Next.js websites, bespoke client portals, and eCommerce platforms tailored to your exact business workflows—with zero bloated page builders.
          </p>
        </div>

        {/* Web Development Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {webServices.map(service => (
            <ServiceCard key={service.id} service={service} />
          ))}
        </div>

        {/* Engineering Standards */}
        <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl p-8 sm:p-12 mb-20">
          <div className="max-w-2xl mx-auto text-center mb-10">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
              Engineering Standards
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 mb-2">
              Built for Speed, Security &amp; Maintainability
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Every web platform is written in clean, modern code with strict performance and security baselines.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 text-sm">
            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#06B6D4] mb-2 font-mono">&lt; 1.0s</div>
              <h3 className="font-bold text-white mb-1">Core Web Vitals</h3>
              <p className="text-xs text-[#94A3B8]">
                Lightweight bundles and edge rendering ensure fast load times on mobile and desktop.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#10B981] mb-2 font-mono">100%</div>
              <h3 className="font-bold text-white mb-1">Type Safety</h3>
              <p className="text-xs text-[#94A3B8]">
                Strict TypeScript and Zod schema validation prevent runtime errors across forms and APIs.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-[#0EA5E9] mb-2 font-mono">SEO</div>
              <h3 className="font-bold text-white mb-1">Semantic Structure</h3>
              <p className="text-xs text-[#94A3B8]">
                Clean HTML hierarchy, OpenGraph metadata, and sitemaps built in from day one.
              </p>
            </div>

            <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
              <div className="text-xl font-bold text-white mb-2 font-mono">Custom</div>
              <h3 className="font-bold text-white mb-1">Project-Based Scope</h3>
              <p className="text-xs text-[#94A3B8]">
                No cookie-cutter templates or rigid pricing tiers—every build is scoped to your requirements.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Planning a website or custom web application?
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-lg mx-auto mb-6">
            Share your project requirements via our contact form or email and we will reply within 24 business hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/contact?service=Web%20Development"
              className="btn-primary"
            >
              <span>Request Web Development</span>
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
