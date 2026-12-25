import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  MapPin,
  Globe,
  ShieldCheck,
  CheckCircle2,
  Code2,
  Database,
  Clock,
  Mail,
} from 'lucide-react';
import { SITE_CONFIG, SITE_URL } from '@/lib/config/site';

export const metadata: Metadata = {
  title: { absolute: 'About Kelvyra | Web & B2B Data Agency' },
  description:
    'Meet Kelvyra, founded by Ashish Yadav in Lucknow, building custom websites, web applications, and AI-powered solutions for businesses across India.',
  keywords: [
    'about Kelvyra',
    'digital growth agency',
    'B2B web development agency India',
    'B2B lead generation company',
    'remote web engineering agency',
  ],
  alternates: {
    canonical: '/about',
  },
  openGraph: {
    title: 'About Kelvyra — Web Development & B2B Lead Generation Agency',
    description:
      'Custom Web Development and verified B2B Lead Generation & Data Research, delivered with institutional discipline and full transparency.',
    url: '/about',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'About Kelvyra — Web Development & B2B Lead Generation Agency',
    description:
      'Custom Web Development and verified B2B Lead Generation & Data Research, delivered with engineering rigor.',
    images: ['/logo.png'],
  },
};

const PRINCIPLES = [
  {
    number: '01',
    title: 'Zero Fabricated Proof',
    description:
      'We do not invent client logos, synthetic revenue metrics, or stock-photo testimonials. Every capability claim maps directly to verifiable deliverables and inspectable architecture.',
  },
  {
    number: '02',
    title: 'Systems Over Brochures',
    description:
      'A website that fails to qualify demand is an overhead cost. We build operational web systems with structured intake forms, deterministic lead scoring, and clean handoffs.',
  },
  {
    number: '03',
    title: 'Clean, Maintainable Engineering',
    description:
      'Every web platform is written in Next.js, React, TypeScript, and Tailwind CSS—free from bloated visual page builders, unnecessary plugins, or fragile dependencies.',
  },
  {
    number: '04',
    title: 'Verified Data Before Volume',
    description:
      'In B2B lead generation, accuracy protects your domain reputation and sales focus. Every prospect record undergoes ICP filtering, multi-step email validation, and deduplication.',
  },
];

export default function AboutPage() {
  const siteUrl = SITE_URL;
  const aboutJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'AboutPage',
        '@id': `${siteUrl}/about#webpage`,
        url: `${siteUrl}/about`,
        name: 'About Kelvyra — Web Development & B2B Lead Generation Agency',
        description: SITE_CONFIG.description,
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'About', item: `${siteUrl}/about` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(aboutJsonLd) }}
      />
      {/* 1. Asymmetric Agency Hero */}
      <section className="agency-hero pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
            <div className="lg:col-span-7">
              <span className="agency-eyebrow mb-6">
                <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                Agency Overview
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.4rem] font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-6">
                Building Digital Solutions for{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#34D399]">
                  Businesses Across India.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mb-8">
                Based in Lucknow, Kelvyra provides custom website development, web applications, and AI-powered business solutions exclusively for businesses in India. We do not offer international or worldwide services.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Link href="/start-a-project" className="btn-primary">
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/services" className="btn-secondary">
                  <span>Explore Capabilities</span>
                </Link>
              </div>
            </div>

            {/* Verified Agency Fact Sheet Panel */}
            <div className="lg:col-span-5">
              <div className="card-studio p-0 overflow-hidden">
                <div className="px-6 py-4 bg-[#070B14] border-b border-white/[0.07] flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8]">
                    Agency Fact Sheet
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-[#34D399]">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
                    Verified
                  </span>
                </div>
                <div className="divide-y divide-white/[0.06]">
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#64748B] flex items-center gap-2">
                      <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                      Headquarters
                    </span>
                    <span className="text-sm font-semibold text-white text-right">
                      {SITE_CONFIG.headquarters.city}, {SITE_CONFIG.headquarters.country}
                    </span>
                  </div>
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#64748B] flex items-center gap-2">
                      <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                      Founded
                    </span>
                    <span className="text-sm font-semibold text-white font-mono">
                      {SITE_CONFIG.founded}
                    </span>
                  </div>
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#64748B] flex items-center gap-2">
                      <Globe className="w-3.5 h-3.5 text-[#06B6D4]" />
                      Delivery Model
                    </span>
                    <span className="text-sm font-semibold text-white text-right">
                      India Only (No International Clients)
                    </span>
                  </div>
                  <div className="px-6 py-4 flex items-center justify-between gap-4">
                    <span className="text-xs text-[#64748B] flex items-center gap-2">
                      <Clock className="w-3.5 h-3.5 text-[#06B6D4]" />
                      Response SLA
                    </span>
                    <span className="text-sm font-semibold text-white text-right">
                      Within 24 Business Hours
                    </span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 1.5 Founder Profile */}
      <section id="founder" className="section-band py-20 md:py-24 scroll-mt-24">
        <div className="site-container">
          <div className="card-studio p-8 sm:p-10 lg:p-12">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="md:col-span-4 lg:col-span-3">
                <div className="relative aspect-[4/5] w-full max-w-[260px] mx-auto md:mx-0 overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B1120]">
                  <Image
                    src="/founder-ashish-yadav.jpg"
                    alt="Ashish Yadav — Founder, Kelvyra"
                    fill
                    sizes="(max-width: 768px) 260px, 280px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </div>
              <div className="md:col-span-8 lg:col-span-9">
                <span className="agency-eyebrow mb-4">
                  <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
                  Founder Profile
                </span>
                <h2 className="text-3xl sm:text-4xl font-extrabold text-white tracking-tight mt-3 mb-2">
                  Ashish Yadav
                </h2>
                <p className="text-sm font-mono uppercase tracking-[0.12em] text-[#22D3EE] mb-4">
                  Founder, Kelvyra &bull; Lucknow, Uttar Pradesh, India
                </p>
                <p className="text-sm sm:text-base text-[#CBD5E1] leading-relaxed max-w-2xl mb-4">
                  Kelvyra was founded by Ashish Yadav with a vision to help Indian businesses build modern, reliable, and performance-focused digital solutions.
                </p>
                <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-2xl mb-6">
                  We specialize in custom websites, web applications, and AI-powered business solutions designed to solve real business challenges.
                </p>
                <div className="inline-flex flex-wrap items-center gap-4 text-xs text-[#94A3B8] pt-4 border-t border-white/[0.08]">
                  <span className="inline-flex items-center gap-1.5">
                    <MapPin className="w-3.5 h-3.5 text-[#22D3EE]" />
                    Headquartered in Lucknow, Uttar Pradesh, India
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <Globe className="w-3.5 h-3.5 text-[#34D399]" />
                    Serving Businesses Across India
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Dual Practice Architecture Band */}
      <section className="section-band py-20 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="agency-eyebrow mb-4">Core Practices</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-3 tracking-tight">
              Two specialized verticals. One accountable standard.
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Engage either vertical independently or combine both into a coordinated inbound and outbound growth infrastructure.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            <div className="card-studio relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#06B6D4] via-[#0EA5E9] to-transparent" />
              <div className="w-11 h-11 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/25 flex items-center justify-center text-[#22D3EE] mb-5">
                <Code2 className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE]">
                Practice 01
              </span>
              <h3 className="text-2xl font-bold text-white mt-1.5 mb-3">
                Web Development &amp; Engineering
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                Custom Next.js websites, client portals, eCommerce stores, and speed modernization engineered for clarity, SEO structure, and conversion.
              </p>
              <Link
                href="/web-development"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:text-[#67E8F9]"
              >
                <span>View Web Development Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="card-studio relative overflow-hidden">
              <div className="absolute inset-x-0 top-0 h-[2px] bg-gradient-to-r from-[#10B981] via-[#34D399] to-transparent" />
              <div className="w-11 h-11 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center text-[#34D399] mb-5">
                <Database className="w-5 h-5" />
              </div>
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#34D399]">
                Practice 02
              </span>
              <h3 className="text-2xl font-bold text-white mt-1.5 mb-3">
                B2B Lead Generation &amp; Data Research
              </h3>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                Targeted decision-maker prospect lists, multi-step email verification, firmographic enrichment, and CRM-ready spreadsheet normalization.
              </p>
              <Link
                href="/lead-generation"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#34D399] hover:text-[#6EE7B7]"
              >
                <span>View Lead Generation Practice</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Operating Principles */}
      <section className="py-20 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="agency-eyebrow-emerald agency-eyebrow mb-4">
              Operating Principles
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-3 tracking-tight">
              How our agency operates
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Clear standards that govern every line of code we ship and every B2B prospect sheet we deliver.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {PRINCIPLES.map((item) => (
              <div key={item.number} className="card-studio">
                <div className="flex items-center justify-between mb-4">
                  <span className="font-mono text-xs font-bold text-[#22D3EE] bg-[#06B6D4]/10 border border-[#06B6D4]/20 px-2.5 py-1 rounded">
                    {item.number}
                  </span>
                  <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">{item.title}</h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed">{item.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Engagement Scopes */}
      <section className="section-band py-20">
        <div className="site-container">
          <div className="max-w-2xl mb-10">
            <span className="agency-eyebrow mb-4">Engagement Models</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 tracking-tight">
              Structured around your scope, never rigid packages
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_CONFIG.engagementScopes.map((scope) => (
              <div
                key={scope.id}
                className="bg-[#070B14] border border-white/[0.08] rounded-xl p-5"
              >
                <h3 className="text-sm font-bold text-white mb-2">{scope.label}</h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{scope.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Closing CTA Panel */}
      <section className="py-20 md:py-24">
        <div className="site-container">
          <div className="agency-cta-panel p-8 sm:p-14 text-center">
            <span className="agency-eyebrow mb-5">Direct Engagement</span>
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mt-3 mb-4 tracking-tight">
              Partner with a disciplined web &amp; B2B data agency
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto mb-8">
              Share your Web Development or B2B Lead Generation requirements for a custom-scoped proposal acknowledged within 24 business hours.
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
