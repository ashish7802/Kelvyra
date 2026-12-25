import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, Code2, Database, ShieldCheck, Zap, Mail } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import { SITE_CONFIG, SITE_URL } from '@/lib/config/site';

export const metadata: Metadata = {
  title: { absolute: 'Web & B2B Data Services | Kelvyra' },
  description:
    "Explore Kelvyra's custom Next.js websites, web applications, eCommerce development and verified B2B lead research services.",
  keywords: [
    'web development services',
    'B2B lead generation services',
    'data enrichment agency',
    'Next.js development company',
    'CRM data cleaning',
    'custom ICP research',
  ],
  alternates: {
    canonical: '/services',
  },
  openGraph: {
    title: 'Services — Web Development & B2B Lead Generation | Kelvyra',
    description:
      'Custom Web Development and verified B2B Lead Generation & Data Research—scoped around your revenue goals.',
    url: '/services',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Services — Web Development & B2B Lead Generation | Kelvyra',
    description:
      'Two specialized agency practices: custom Web Development and verified B2B Lead Generation & Data Research.',
    images: ['/logo.png'],
  },
};

const STANDARDS = [
  {
    metric: 'Core Web',
    title: 'Performance Baseline',
    description:
      'Lightweight component bundles, optimized assets, and edge rendering built for fast mobile and desktop loads.',
    accent: 'text-[#22D3EE]',
    icon: Zap,
  },
  {
    metric: 'Strict TS',
    title: 'End-to-End Type Safety',
    description:
      'Strict TypeScript and Zod schema validation across forms, actions, and APIs for reliable production behavior.',
    accent: 'text-[#34D399]',
    icon: Code2,
  },
  {
    metric: 'SMTP QA',
    title: 'Verified B2B Hygiene',
    description:
      'Syntax, MX, and deliverability validation plus deduplication so lists import cleanly into modern CRMs.',
    accent: 'text-[#38BDF8]',
    icon: Database,
  },
  {
    metric: 'OWASP',
    title: 'Security Hardened',
    description:
      'Row-level security policies, CSP headers, rate limiting, and sanitized CSV exports built into system architecture.',
    accent: 'text-white',
    icon: ShieldCheck,
  },
];

export default function ServicesPage() {
  const siteUrl = SITE_URL;
  const webServices = SITE_CONFIG.services.filter(
    (s) => s.pillar === 'web-development'
  );
  const leadGenServices = SITE_CONFIG.services.filter(
    (s) => s.pillar === 'lead-generation'
  );
  const servicesJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/services#webpage`,
        url: `${siteUrl}/services`,
        name: 'Kelvyra Services — Web Development & B2B Lead Generation',
        description: SITE_CONFIG.description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: SITE_CONFIG.services.map((s, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: s.title,
            url: `${siteUrl}/services/${s.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Services', item: `${siteUrl}/services` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(servicesJsonLd) }}
      />
      {/* Hero */}
      <section className="agency-hero pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <span className="agency-eyebrow mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
              Agency Capabilities
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-5">
              Web Development &amp; B2B Lead Generation
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mb-8">
              Two specialized, independently scoped agency practices built to strengthen digital credibility and outbound pipeline. Engage either vertical based on your immediate priority.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <a href="#web-vertical" className="btn-primary">
                <span>Web Development ({webServices.length})</span>
                <ArrowRight className="w-4 h-4" />
              </a>
              <a href="#lead-vertical" className="btn-secondary">
                <span>B2B Lead Generation ({leadGenServices.length})</span>
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Vertical 01: Web Development */}
      <section id="web-vertical" className="py-20 md:py-24 scroll-mt-24">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/[0.08]">
            <div className="max-w-2xl">
              <span className="agency-eyebrow mb-3">
                Vertical 01 &bull; Web Development
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 tracking-tight">
                Web Engineering &amp; Conversion Systems
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8]">
                Custom Next.js websites, full-stack client portals, eCommerce storefronts, and performance modernization.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/web-development" className="btn-secondary text-xs py-2.5 px-4">
                <span>Dedicated Practice Page</span>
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
            {webServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Vertical 02: B2B Lead Generation */}
      <section
        id="lead-vertical"
        className="section-band py-20 md:py-24 scroll-mt-24"
      >
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12 pb-8 border-b border-white/[0.08]">
            <div className="max-w-2xl">
              <span className="agency-eyebrow agency-eyebrow-emerald mb-3">
                Vertical 02 &bull; B2B Lead Generation
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 tracking-tight">
                Verified Prospect Lists &amp; Data Enrichment
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8]">
                Targeted decision-maker lists, CRM-ready data cleaning, firmographic enrichment, and bespoke ICP research.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link href="/lead-generation" className="btn-secondary text-xs py-2.5 px-4">
                <span>Dedicated Practice Page</span>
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
            {leadGenServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-20 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="agency-eyebrow mb-4">Delivery Standards</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 tracking-tight">
              Non-negotiable engineering &amp; data baselines
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Every project delivered by Kelvyra is verified against consistent quality controls before handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {STANDARDS.map((item) => {
              const Icon = item.icon;
              return (
                <div key={item.title} className="card-studio">
                  <div className="flex items-center justify-between mb-5">
                    <span className={`font-mono text-lg font-bold ${item.accent}`}>
                      {item.metric}
                    </span>
                    <Icon className="w-4 h-4 text-[#64748B]" />
                  </div>
                  <h3 className="text-sm font-bold text-white mb-2">{item.title}</h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed">{item.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Flexible, Project-Based Pricing (no separate pricing page or fixed tiers) */}
      <section id="pricing" className="section-band py-20 md:py-24 scroll-mt-24">
        <div className="site-container">
          <div className="card-studio p-8 sm:p-12 lg:p-14 border-[#06B6D4]/25">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
              <div className="lg:col-span-8">
                <span className="agency-eyebrow mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#34D399]" />
                  Custom Quotations
                </span>
                <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 mb-4 tracking-tight">
                  Flexible, Project-Based Pricing
                </h2>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl mb-4">
                  Every business has unique requirements. At Kelvyra, project pricing is based on scope, complexity, features, integrations, and development requirements.
                </p>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl">
                  Share your project details with us, and we will provide a customized quotation based on your specific needs. Available exclusively for businesses in India — we do not take on international projects.
                </p>
              </div>
              <div className="lg:col-span-4 flex lg:justify-end">
                <Link href="/contact" className="btn-primary px-7 py-3.5 text-sm sm:text-base w-full sm:w-auto justify-center">
                  <span>Get a Custom Quote</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Closing CTA */}
      <section className="pb-24">
        <div className="site-container">
          <div className="agency-cta-panel p-8 sm:p-14 text-center">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Have a web build or B2B data scope in mind?
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto mb-8">
              Every engagement is custom-scoped around your deliverables and timeline. Reach out via our contact form or direct email.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary w-full sm:w-auto">
                <span>Contact Kelvyra</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="btn-secondary w-full sm:w-auto"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
