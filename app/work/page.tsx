import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Layers, Workflow, CheckCircle2 } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { getPortfolioProjects } from '@/actions/portfolio';

export const metadata: Metadata = {
  title: 'Capabilities & Reference Architectures',
  description:
    'Review Kelvyra’s engineering reference architectures and product builds across lead intelligence systems, corporate B2B websites, and custom web applications.',
  keywords: [
    'Kelvyra portfolio',
    'web development case architectures',
    'B2B website builds',
    'lead intelligence dashboard',
    'Next.js reference projects',
  ],
  alternates: {
    canonical: '/work',
  },
  openGraph: {
    title: 'Capabilities & Reference Architectures — Kelvyra',
    description:
      'Production-grade architecture builds and technical showcases delivered by Kelvyra across web engineering and lead systems.',
    url: '/work',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Capabilities & Reference Architectures — Kelvyra',
    description:
      'Architecture builds and technical showcases from Kelvyra across web engineering and lead systems.',
    images: ['/logo.png'],
  },
};

export default async function WorkPage() {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kelvyra.in').replace(/\/$/, '');
  const projects = await getPortfolioProjects();
  const workJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/work#webpage`,
        url: `${siteUrl}/work`,
        name: 'Kelvyra Selected Work & Reference Architectures',
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: projects.map((p, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: p.title,
            url: `${siteUrl}/work#${p.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Work', item: `${siteUrl}/work` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(workJsonLd) }}
      />
      {/* Hero */}
      <section className="agency-hero pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="site-container relative z-10">
          <div className="max-w-3xl">
            <span className="agency-eyebrow mb-5">
              <Layers className="w-3.5 h-3.5" />
              Selected Work &amp; Architectures
            </span>
            <h1 className="text-4xl sm:text-5xl lg:text-[3.35rem] font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-5">
              Engineering showcases &amp; reference builds
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl mb-8">
              Architectural builds engineered to demonstrate our frontend performance standards, conversion UX, and structured lead qualification systems.
            </p>

            {/* Transparent Disclosure Notice */}
            <div className="p-4 sm:p-5 rounded-xl bg-[#0B1120]/90 border border-white/[0.09] text-xs text-[#94A3B8] max-w-2xl">
              <div className="flex items-start gap-3">
                <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <div>
                  <span className="font-semibold text-white block mb-0.5">
                    Disclosure Notice
                  </span>
                  The builds below are internal agency reference architectures and product demonstrations engineered by Kelvyra to illustrate our technical standards and delivery capabilities. They do not represent confidential client deliverables or fabricated third-party metrics.
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-20 md:py-24">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {projects.map((project) => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>
        </div>
      </section>

      {/* How We Adapt Patterns */}
      <section className="section-band py-20">
        <div className="site-container">
          <div className="max-w-2xl mb-10">
            <span className="agency-eyebrow mb-3">Custom Scoping</span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 tracking-tight">
              How reference patterns become production systems
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="card-studio">
              <Workflow className="w-5 h-5 text-[#22D3EE] mb-4" />
              <h3 className="text-base font-bold text-white mb-2">1. Requirement Mapping</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                We align page hierarchy, intake fields, and data schemas directly to your team&apos;s sales and operational workflow.
              </p>
            </div>
            <div className="card-studio">
              <Layers className="w-5 h-5 text-[#34D399] mb-4" />
              <h3 className="text-base font-bold text-white mb-2">2. Modular Build</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Every system is authored cleanly in TypeScript and Next.js with zero page-builder bloat or fragile third-party lock-in.
              </p>
            </div>
            <div className="card-studio">
              <CheckCircle2 className="w-5 h-5 text-[#38BDF8] mb-4" />
              <h3 className="text-base font-bold text-white mb-2">3. QA &amp; Production Handoff</h3>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Cross-device testing, SEO verification, and clean repository documentation complete every delivery milestone.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-20 md:py-24">
        <div className="site-container">
          <div className="agency-cta-panel p-8 sm:p-14 text-center">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-4 tracking-tight">
              Need a solution similar to one of these builds?
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8] max-w-xl mx-auto mb-8">
              We adapt proven architectural patterns—from real-time lead qualification hubs to B2B corporate websites—tailored to your exact scope.
            </p>
            <Link href="/start-a-project" className="btn-primary">
              <span>Request a Scoped Proposal</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
