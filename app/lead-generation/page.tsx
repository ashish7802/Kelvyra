import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, CheckCircle2, Database, Mail, PhoneCall, Table2 } from 'lucide-react';
import ServiceCard from '@/components/ServiceCard';
import LeadIntelligenceShowcase from '@/components/LeadIntelligenceShowcase';
import { SITE_CONFIG, SITE_URL } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'B2B Lead Generation & Data Research',
  description:
    'Verified B2B prospect lists, decision-maker email research, data enrichment and CRM-ready spreadsheets delivered by Kelvyra.',
  keywords: [
    'B2B lead generation agency',
    'verified B2B prospect lists',
    'B2B data research',
    'contact data enrichment',
    'CRM data cleaning',
    'custom ICP lead research',
  ],
  alternates: {
    canonical: '/lead-generation',
  },
  openGraph: {
    title: 'B2B Lead Generation & Data Research | Kelvyra',
    description:
      'Verified B2B prospect lists (Founders, CEOs, Decision-Makers), data cleaning, enrichment, and custom ICP lead research.',
    url: '/lead-generation',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra Lead Generation' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'B2B Lead Generation & Data Research | Kelvyra',
    description:
      'Verified decision-maker prospect lists and CRM-ready B2B data research tailored to your ICP.',
    images: ['/logo.png'],
  },
};

const SCHEMA_FIELDS = [
  'First & Last Name',
  'Verified Job Title / Role',
  'Verified Work Email Address',
  'Contact LinkedIn Profile URL',
  'Company Name & Website Domain',
  'Industry & Niche Category',
  'Company Headcount / Size Range',
  'HQ City, State & Country',
];

export default function LeadGenerationPage() {
  const siteUrl = SITE_URL;
  const leadGenServices = SITE_CONFIG.services.filter(
    (s) => s.pillar === 'lead-generation'
  );

  const leadFaqs = [
    {
      question: 'How does Kelvyra verify business emails?',
      answer:
        'Every prospect email undergoes syntax validation, DNS and MX record lookups, SMTP deliverability checks, and active role verification against company websites and LinkedIn profiles to minimize hard bounces.',
    },
    {
      question: 'What information is included in a B2B prospect list?',
      answer:
        'Standard deliveries include First & Last Name, Verified Job Title, Verified Work Email, LinkedIn Profile URL, Company Name & Domain, Industry Category, Company Headcount, and HQ Location.',
    },
    {
      question: 'What is ICP-based lead research?',
      answer:
        'ICP-based research builds targeted prospect lists strictly around your Ideal Customer Profile—filtering by niche industry vertical, employee headcount, geography, buying signals, and specific decision-maker roles rather than generic bulk directories.',
    },
    {
      question: 'How is prospect data delivered?',
      answer:
        'Data is deduplicated, normalized, and delivered in clean CSV, XLSX, or Google Sheets formatted for direct import into HubSpot, Salesforce, Pipedrive, or Airtable.',
    },
    {
      question: 'What is the difference between data enrichment and lead generation?',
      answer:
        'Lead generation sources brand-new accounts and decision-makers matching your ICP from scratch, whereas data enrichment appends missing emails, titles, headcount, and firmographics to an existing company or contact list you already have.',
    },
  ];

  const leadJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Service',
        '@id': `${siteUrl}/lead-generation#service`,
        name: 'B2B Lead Generation & Data Research',
        serviceType: 'B2B Lead Generation',
        description:
          'Verified B2B prospect lists, decision-maker contact research, data enrichment, and CRM-ready data cleaning & formatting delivered by Kelvyra.',
        url: `${siteUrl}/lead-generation`,
        provider: {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: SITE_CONFIG.name,
          url: siteUrl,
        },
        areaServed: ['India', 'Worldwide'],
        hasOfferCatalog: {
          '@type': 'OfferCatalog',
          name: 'B2B Lead Generation Services',
          itemListElement: leadGenServices.map((s) => ({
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
          { '@type': 'ListItem', position: 2, name: 'Lead Generation', item: `${siteUrl}/lead-generation` },
        ],
      },
      {
        '@type': 'FAQPage',
        mainEntity: leadFaqs.map((faq) => ({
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
        dangerouslySetInnerHTML={{ __html: JSON.stringify(leadJsonLd) }}
      />
      {/* Split Hero */}
      <section className="agency-hero pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <span className="agency-eyebrow agency-eyebrow-emerald mb-5">
                <Database className="w-3.5 h-3.5" />
                Practice 02 &bull; B2B Lead Generation
              </span>
              <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-5">
                Verified B2B data built around your{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#34D399] to-[#22D3EE]">
                  Ideal Customer Profile.
                </span>
              </h1>
              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mb-8">
                Stop wasting outbound cycles on bounced emails and outdated directories. We manually research, verify, enrich, and format clean B2B prospect datasets ready for immediate CRM import.
              </p>
              <div className="flex flex-wrap items-center gap-3.5">
                <Link
                  href="/contact?service=B2B%20Lead%20Generation"
                  className="btn-primary"
                >
                  <span>Request Custom Lead Research</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a href="#capabilities" className="btn-secondary">
                  <span>View Services</span>
                </a>
              </div>
            </div>

            {/* Deliverable Schema Panel */}
            <div className="lg:col-span-5">
              <div className="card-studio p-0 overflow-hidden">
                <div className="px-6 py-4 bg-[#070B14] border-b border-white/[0.07] flex items-center justify-between">
                  <span className="inline-flex items-center gap-2 text-[11px] font-mono uppercase tracking-widest text-[#34D399]">
                    <Table2 className="w-3.5 h-3.5" />
                    Standard Output Schema
                  </span>
                  <span className="text-[11px] font-mono text-[#64748B]">CSV / XLSX / Sheets</span>
                </div>
                <div className="p-5 grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                  {SCHEMA_FIELDS.map((field) => (
                    <div
                      key={field}
                      className="flex items-center gap-2 bg-[#070B14] border border-white/[0.06] rounded-lg px-3 py-2.5"
                    >
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
                      <span className="text-xs text-[#E2E8F0] font-medium leading-tight">
                        {field}
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section id="capabilities" className="py-20 md:py-24 scroll-mt-24">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="agency-eyebrow agency-eyebrow-emerald mb-3">
              Capabilities
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 tracking-tight">
              Lead generation &amp; data research services
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Project-based or recurring B2B research tailored to your target industries, seniority levels, and CRM schema.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {leadGenServices.map((service) => (
              <ServiceCard key={service.id} service={service} />
            ))}
          </div>
        </div>
      </section>

      {/* Interactive B2B Lead Intelligence Showcase (Synthetic Demo Data) */}
      <section className="py-20 md:py-24 border-t border-white/[0.07]">
        <div className="site-container">
          <LeadIntelligenceShowcase />
        </div>
      </section>

      {/* 4-Step Verification Workflow */}
      <section className="section-band py-20 md:py-24">
        <div className="site-container">
          <div className="max-w-2xl mb-12">
            <span className="agency-eyebrow agency-eyebrow-emerald mb-3">
              Verification Workflow
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-white mt-3 mb-2 tracking-tight">
              How every prospect list is verified
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Four structured QA stages protect your sender domain and eliminate manual spreadsheet cleanup.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
            {SITE_CONFIG.leadGenProcess.map((step) => (
              <div key={step.step} className="card-studio flex flex-col justify-between">
                <div>
                  <span className="font-mono text-xs font-bold text-[#34D399] bg-[#10B981]/10 border border-[#10B981]/25 px-2.5 py-1 rounded">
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
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{d}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Quality Standards */}
      <section className="py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <div className="font-mono text-base font-bold text-[#34D399] mb-2">ICP Fit</div>
              <h3 className="text-sm font-bold text-white mb-1.5">Targeted Decision-Makers</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Founders, CEOs, VPs, and department heads matched strictly to your industry, headcount, and region.
              </p>
            </div>
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <div className="font-mono text-base font-bold text-[#22D3EE] mb-2">SMTP QA</div>
              <h3 className="text-sm font-bold text-white mb-1.5">Verified Work Emails</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Syntax, MX, and deliverability validation minimize hard bounces and safeguard domain reputation.
              </p>
            </div>
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <div className="inline-flex items-center gap-1.5 font-mono text-base font-bold text-[#38BDF8] mb-2">
                <PhoneCall className="w-4 h-4" />
                <span>Direct Dial</span>
              </div>
              <h3 className="text-sm font-bold text-white mb-1.5">Verified Phone Numbers</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Active, cross-checked business and direct-dial numbers included where available for multi-channel outreach.
              </p>
            </div>
            <div className="bg-[#0B1120] p-6 rounded-2xl border border-white/[0.08]">
              <div className="font-mono text-base font-bold text-white mb-2">0 Dupes</div>
              <h3 className="text-sm font-bold text-white mb-1.5">Cleaned &amp; Deduplicated</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Standardized columns and deduplication ready for HubSpot, Salesforce, Pipedrive, or Airtable.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Service FAQs (Visible + JSON-LD parity) */}
      <section className="pb-20">
        <div className="site-container">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-6 tracking-tight">
            B2B Lead Generation FAQs
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {leadFaqs.map((faq) => (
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
              Need a verified B2B prospect list or data cleanup?
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto mb-8">
              Share your Ideal Customer Profile, target roles, or spreadsheet cleanup brief via our contact form or email.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/contact?service=B2B%20Lead%20Generation"
                className="btn-primary w-full sm:w-auto"
              >
                <span>Request Custom Lead Research</span>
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
