import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Globe, MapPin, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import QuickContactForm from '@/components/QuickContactForm';
import { SITE_CONFIG, SITE_URL } from '@/lib/config/site';

export const metadata: Metadata = {
  title: { absolute: 'Contact Kelvyra | Start a Project' },
  description:
    'Contact Kelvyra for custom web development or verified B2B lead research. Share your requirements and receive a response within 24 business hours.',
  keywords: [
    'contact Kelvyra',
    'hire web development agency',
    'request B2B lead list',
    'custom project quote',
  ],
  alternates: {
    canonical: '/contact',
  },
  openGraph: {
    title: 'Contact Kelvyra — Web Development & B2B Lead Generation Agency',
    description:
      'Get in touch with Kelvyra for custom websites, web applications, verified B2B prospect lists, and CRM-ready data research.',
    url: '/contact',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Contact Kelvyra — Web Development & B2B Lead Generation Agency',
    description:
      'Reach Kelvyra for custom websites, web applications, and verified B2B lead generation.',
    images: ['/logo.png'],
  },
};

export default function ContactPage() {
  const siteUrl = SITE_URL;
  const contactJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'ContactPage',
        '@id': `${siteUrl}/contact#webpage`,
        url: `${siteUrl}/contact`,
        name: 'Contact Kelvyra',
        isPartOf: { '@id': `${siteUrl}/#website` },
        about: { '@id': `${siteUrl}/#organization` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Contact', item: `${siteUrl}/contact` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(contactJsonLd) }}
      />
      {/* Hero */}
      <section className="agency-hero pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <span className="agency-eyebrow mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-[#10B981]" />
              Direct Communications
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-4">
              Contact Kelvyra
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
              Looking for custom Web Development, verified B2B Lead Generation &amp; Data Research, or both? Share your brief directly below or email our team. Kelvyra serves businesses exclusively in India — we do not take on international or worldwide projects.
            </p>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="py-16 md:py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Agency Details */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="card-studio p-0 overflow-hidden">
                <div className="px-6 py-4 bg-[#070B14] border-b border-white/[0.07]">
                  <h2 className="text-xs font-mono font-semibold uppercase tracking-widest text-[#94A3B8]">
                    Agency Details
                  </h2>
                </div>
                <div className="p-6 space-y-5 text-sm">
                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-[#06B6D4]/10 border border-[#06B6D4]/20 flex items-center justify-center text-[#22D3EE] shrink-0">
                      <Mail className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#64748B] block uppercase tracking-wider mb-0.5">
                        Direct Email
                      </span>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-white hover:text-[#22D3EE] font-semibold transition-colors"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-[#06B6D4]/10 border border-[#06B6D4]/20 flex items-center justify-center text-[#22D3EE] shrink-0">
                      <MapPin className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#64748B] block uppercase tracking-wider mb-0.5">
                        Headquarters
                      </span>
                      <span className="text-white font-semibold">
                        {SITE_CONFIG.headquarters.formatted}
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-[#10B981]/10 border border-[#10B981]/20 flex items-center justify-center text-[#34D399] shrink-0">
                      <Clock className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#64748B] block uppercase tracking-wider mb-0.5">
                        Response SLA
                      </span>
                      <span className="text-white font-medium leading-snug block">
                        Remote operations &bull; Acknowledged within 24 business hours
                      </span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3.5">
                    <div className="w-9 h-9 rounded-lg bg-[#0EA5E9]/10 border border-[#0EA5E9]/20 flex items-center justify-center text-[#38BDF8] shrink-0">
                      <Globe className="w-4 h-4" />
                    </div>
                    <div>
                      <span className="text-[11px] font-mono text-[#64748B] block uppercase tracking-wider mb-0.5">
                        LinkedIn
                      </span>
                      <a
                        href={SITE_CONFIG.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#22D3EE] hover:underline font-medium"
                      >
                        linkedin.com/company/kelvyra
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Start a Project Box */}
              <div className="agency-cta-panel p-6 sm:p-7 rounded-2xl">
                <span className="text-[11px] font-mono font-semibold text-[#22D3EE] uppercase tracking-widest block mb-2">
                  Detailed Project Brief?
                </span>
                <h3 className="text-lg font-bold text-white mb-2">
                  Use our Structured Intake Engine
                </h3>
                <p className="text-xs text-[#94A3B8] leading-relaxed mb-5">
                  For multi-phase web builds or custom ICP lead generation volume, submit structured requirements for a tailored proposal.
                </p>
                <Link href="/start-a-project" className="btn-primary w-full justify-center text-xs py-3">
                  <span>Open Project Scoping Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>

              <div className="text-xs text-[#64748B] flex items-center gap-2.5 px-1">
                <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0" />
                <span>Strict confidentiality. Zero third-party sharing or unsolicited marketing.</span>
              </div>
            </div>

            {/* Right Column: Contact Form */}
            <div className="lg:col-span-7">
              <div className="card-studio p-7 sm:p-9">
                <div className="mb-7 pb-5 border-b border-white/[0.07]">
                  <h2 className="text-xl font-bold text-white mb-1.5">Send a Direct Message</h2>
                  <p className="text-xs text-[#94A3B8]">
                    Select your service pillar and outline your goals—we respond within 24 business hours.
                  </p>
                </div>
                <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-[#070B14]" />}>
                  <QuickContactForm />
                </Suspense>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
