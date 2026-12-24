import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Code2, Mail, ShieldCheck, Zap } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import { SITE_CONFIG, SITE_URL } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Web Development & Custom Web Apps',
  description:
    'Custom Next.js websites, client portals, eCommerce stores and speed optimization built by Kelvyra for B2B growth.',
  keywords: [
    'Next.js web development agency',
    'custom web applications',
    'B2B website development',
    'conversion-focused web design',
    'eCommerce development',
    'website redesign and speed optimization',
  ],
  alternates: {
    canonical: '/web-development',
  },
  openGraph: {
    title: 'Web Development & Custom Web Applications | Kelvyra',
    description:
      'Fast, SEO-ready websites, custom web applications, eCommerce builds, and ongoing technical maintenance.',
    url: '/web-development',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra Web Development' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Web Development & Custom Web Applications | Kelvyra',
    description:
      'Fast, SEO-ready Next.js websites and bespoke web applications engineered for B2B conversion.',
    images: ['/logo.png'],
  },
};

const CORE_STACK = [
  { layer: 'Frontend', value: 'Next.js (App Router), React, TypeScript' },
  { layer: 'Styling', value: 'Tailwind CSS & Responsive Design Systems' },
  { layer: 'Database & Auth', value: 'Supabase (PostgreSQL) with RLS' },
  { layer: 'APIs & Email', value: 'Node.js, Server Actions, Resend' },
  { layer: 'Deployment', value: 'Vercel Edge Network & SSL/TLS' },
];

export default function WebDevelopmentPage() {
  const siteUrl = SITE_URL;
  const webServices = SITE_CONFIG.services.filter(
    (s) => s.pillar === 'web-development'
  );

  const webFaqs = [
    {
      question: 'What does custom Next.js development include?',
      answer:
        'Custom Next.js development includes responsive App Router UI engineering in React, TypeScript, and Tailwind CSS, server-side form validation, database integration (Supabase/PostgreSQL), security headers, technical SEO metadata, and structured JSON-LD schema.',
    },
    {
      question: 'How much does business website development cost?',
      answer:
        'Every engagement is custom-scoped based on page count, integrations, database complexity, and timeline. Share your requirements through www.kelvyra.in/start-a-project or email contact@kelvyra.in for a written proposal within 24 business hours.',
    },
    {
      question: 'How do you preserve SEO during a website redesign?',
      answer:
        'We map existing URLs to preserve slugs or configure 301/308 permanent redirects, keep canonical tags aligned to one preferred host, maintain semantic heading hierarchy, optimize Core Web Vitals, and validate sitemaps and structured data before launch.',
    },
    {
      question: 'Who owns the source code after delivery?',
      answer:
        'Clients receive ownership of custom project source code and deliverables as governed by the project Statement of Work (SOW) upon completion.',
    },
    {
      question: 'What is included in a custom web application?',
      answer:
        'Custom web applications include user authentication, role-based access control, PostgreSQL/Supabase schema with Row-Level Security (RLS), searchable operational dashboards, and CSV export functionality.',
    },
  ];

  const webJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${siteUrl}/web-development#service`,
        name: 'Custom Web Development & Web Applications',
        serviceType: 'Web Development',
        description:
          'Custom Next.js websites, conversion-focused B2B sites, client portals, eCommerce stores, and speed optimization engineered by Kelvyra.',
        url: `${siteUrl}/web-development`,
        provider: {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: SITE_CONFIG.name,
          url: siteUrl,
        },
        areaServed: ['India', 'Worldwide'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'Web Development Services',
          itemListElement: webServices.map((s) => ({
            '@type': 'Offer',
            itemOffered: {
              '@type': 'Service',
              name: s.title,
              url: `${siteUrl}/services/${s.slug}`,
              description: s.shortDescription,
            },
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Web Development', item: `${siteUrl}/web-development` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: webFaqs.map((faq) => ({
          '@type': 'Question',
          name: faq.question,
          acceptedAnswer: { '@type': 'Answer', text: faq.answer },
        })),
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(webJsonLd) }}
      />
      {/* Split Hero */}
      <section className="agency-hero pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="agency-eyebrow mb-5">
                <Code2 className="w-3.5 h-3.5" />
                Practice 01 &bull; Web Development
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-5">
                Custom websites &amp; web applications{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] to-[#38BDF8]">
                  built to convert.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mb-8">
                We engineer fast, SEO-ready Next.js platforms, bespoke client portals, and eCommerce systems tailored to your operational workflows—with zero bloated page builders.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?service=Web%20Development"
                  className="btn-primary"
                >
                  <span>Request Web Development Scope</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#capabilities" className="btn-secondary">
                  <span>View Capabilities</span>
                </a>
              </div>
            </div>

            {/* Architecture Stack Panel */}
            <div className="lg:col-span-5">
              <div className="card-studio p-0 overflow-hidden">
                <div className="px-6 py-4 bg-[#070B14] border-b border-white/[0.07] flex items-center justify-between">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE]">
                    Verified Tech Stack
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">Production Ready</span>
                </div>
                <div className="divide-y divide-white/[0.06]">
                  {CORE_STACK.map((row) => (
                    <div
                      key={row.layer}
                      className="px-6 py-3.5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1"
                    >
                      <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                        {row.layer}
                      </span>
                      <span className="text-xs sm:text-sm font-medium text-white sm:text-right">
                        {row.value}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Capabilities Grid */}
      <section id="capabilities" className="py-20 md:py-24 scroll-mt-24">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="agency-eyebrow mb-3">Capabilities</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 tracking-tight">
              Web engineering services
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Every build is scoped cleanly around deliverables, performance baselines, and maintainable source code.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {webServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* 4-Step Delivery Process */}
      <section className="section-band py-20 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="agency-eyebrow mb-3">Execution Workflow</span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 tracking-tight">
              Four-phase engineering delivery
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Clear milestones from initial discovery through production deployment and handoff.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_CONFIG.webProcess.map((step) => (
              <div key={step.step} className="card-studio flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[#22D3EE] bg-[#06B6D4]/10 border border-[#06B6D4]/20 px-2.5 py-1 rounded">
                    STEP {step.number}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-4 mb-2">{step.title}</h3>
                  <p className="text-xs text-[#94A3B8] leading-relaxed mb-5">
                    {step.description}
                  </p>
                </div>
                <div className="pt-4 border-t border-white/[0.06] space-y-2">
                  {step.deliverables.map((d) => (
                    <div key={d} className="flex items-start gap-2 text-[11px] text-[#CBD5E1]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#06B6D4] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Standards Strip */}
      <section className="py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <Zap className="w-5 h-5 text-[#22D3EE] mb-4" />
              <h3 className="text-sm font-bold text-white mb-1.5">Core Web Vitals</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Lightweight bundles and edge rendering ensure fast load times on mobile and desktop.
              </p>
            </div>
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <Code2 className="w-5 h-5 text-[#34D399] mb-4" />
              <h3 className="text-sm font-bold text-white mb-1.5">Strict Type Safety</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Strict TypeScript and Zod schema validation prevent runtime errors across forms and APIs.
              </p>
            </div>
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <ShieldCheck className="w-5 h-5 text-[#38BDF8] mb-4" />
              <h3 className="text-sm font-bold text-white mb-1.5">Technical SEO Built-In</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Clean semantic HTML, canonical URLs, OpenGraph metadata, JSON-LD, and XML sitemaps.
              </p>
            </div>
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <CheckCircle2 className="w-5 h-5 text-white mb-4" />
              <h3 className="text-sm font-bold text-white mb-1.5">Custom-Scoped Delivery</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                No cookie-cutter templates or rigid tiers—every build is scoped to your requirements.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs (Visible + JSON-LD parity) */}
      <section className="pb-20">
        <div className="site-container">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 tracking-tight">
            Web Development FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {webFaqs.map((faq) => (
              <div key={faq.question} className="card-studio">
                <h3 className="text-sm font-bold text-white mb-2 leading-snug">
                  {faq.question}
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed">{faq.answer}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="pb-24">
        <div className="site-container">
          <div className="agency-cta-panel p-8 sm:p-14 text-center">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Planning a website or custom web application?
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto mb-8">
              Share your requirements via our contact form or direct email and receive a scoped reply within 24 business hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact?service=Web%20Development"
                className="btn-primary w-full sm:w-auto"
              >
                <span>Request Web Development</span>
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
