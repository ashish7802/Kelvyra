import React from 'react';
import type { Metadata } from 'next';
import { ShieldCheck, Clock, Lock } from 'lucide-react';
import LeadIntakeForm from '@/components/LeadIntakeForm';
import { SITE_URL } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Start a Project — Request a Custom Scope',
  description:
    'Submit your Web Development or B2B Lead Generation requirements through our structured intake engine. Receive a scoped agency proposal within 24 business hours.',
  keywords: [
    'start a web project',
    'request B2B lead list quote',
    'custom agency proposal',
    'Kelvyra intake',
  ],
  alternates: {
    canonical: '/start-a-project',
  },
  openGraph: {
    title: 'Start a Project | Kelvyra',
    description:
      'Submit your Web Development or B2B Lead Generation requirements for a custom-scoped proposal within 24 business hours.',
    url: '/start-a-project',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Start a Project | Kelvyra',
    description:
      'Request a custom Web Development or B2B Lead Generation proposal from Kelvyra.',
    images: ['/logo.png'],
  },
};

export default function StartAProjectPage() {
  const startJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebPage',
        '@id': `${SITE_URL}/start-a-project#webpage`,
        url: `${SITE_URL}/start-a-project`,
        name: 'Start a Project | Kelvyra',
        isPartOf: { '@id': `${SITE_URL}/#website` },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: SITE_URL },
          { '@type': 'ListItem', position: 2, name: 'Start a Project', item: `${SITE_URL}/start-a-project` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(startJsonLd) }}
      />
      {/* Hero */}
      <section className="agency-hero pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="site-container relative z-10 text-center max-w-3xl mx-auto">
          <span className="agency-eyebrow mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-[#06B6D4]" />
            Structured Intake Engine
          </span>

          <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-5">
            Start Your Project
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mx-auto mb-8">
            Provide your Web Development or B2B Lead Generation requirements, target timeline, and scope. Every submission is reviewed directly to prepare a custom proposal.
          </p>

          {/* SLA Strip */}
          <div className="inline-flex flex-wrap items-center justify-center gap-x-7 gap-y-3 px-6 py-3 rounded-full bg-[#0B1120]/90 border border-white/[0.08] text-xs text-[#CBD5E1]">
            <span className="flex items-center gap-2">
              <Clock className="w-3.5 h-3.5 text-[#22D3EE]" />
              24-Hour Scope Assessment
            </span>
            <span className="flex items-center gap-2">
              <Lock className="w-3.5 h-3.5 text-[#34D399]" />
              Strict Confidentiality
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#22D3EE]" />
              Zero Automated Spam
            </span>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-16 md:py-20">
        <div className="site-container">
          <LeadIntakeForm />

          {/* What Happens Next */}
          <div className="max-w-3xl mx-auto mt-16 card-studio p-7 sm:p-9">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE] block mb-2">
              Next Steps
            </span>
            <h2 className="text-xl font-bold text-white mb-6">
              What happens after you submit
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-xs text-[#94A3B8]">
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-4">
                <span className="font-mono text-[#22D3EE] font-bold block mb-1.5">01</span>
                <span className="font-bold text-white block mb-1 text-sm">Intake &amp; Review</span>
                <p className="leading-relaxed">
                  We evaluate your goals, deliverables, and timeline against our technical and research capacity.
                </p>
              </div>
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-4">
                <span className="font-mono text-[#22D3EE] font-bold block mb-1.5">02</span>
                <span className="font-bold text-white block mb-1 text-sm">Scoped Proposal</span>
                <p className="leading-relaxed">
                  You receive a structured recommendation detailing deliverables, phases, and milestone schedule.
                </p>
              </div>
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-4">
                <span className="font-mono text-[#34D399] font-bold block mb-1.5">03</span>
                <span className="font-bold text-white block mb-1 text-sm">Kickoff</span>
                <p className="leading-relaxed">
                  Upon approval, we finalize requirements and begin execution via email and your project board.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
