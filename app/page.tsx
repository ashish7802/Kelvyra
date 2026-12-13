import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, MapPin, Globe } from 'lucide-react';
import LeadFlowVisual from '@/components/LeadFlowVisual';
import ServiceCard from '@/components/ServiceCard';
import ProjectCard from '@/components/ProjectCard';
import ProcessSection from '@/components/ProcessSection';
import FaqAccordion from '@/components/FaqAccordion';
import { SITE_CONFIG } from '@/lib/config/site';

export default function HomePage() {
  const webServices = SITE_CONFIG.services.filter(s => s.pillar === 'web-development');
  const leadGenServices = SITE_CONFIG.services.filter(s => s.pillar === 'lead-generation');

  return (
    <div className="flex flex-col">
      {/* 1. HERO SECTION */}
      <section className="relative pt-32 pb-20 md:pt-40 md:pb-28 overflow-hidden">
        {/* Architectural subtle ambient background */}
        <div className="absolute inset-0 subtle-grid opacity-75 pointer-events-none" />
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[350px] bg-gradient-to-b from-[#06B6D4]/10 to-transparent blur-[120px] pointer-events-none" />

        <div className="site-container relative z-10">
          <div className="max-w-3xl mx-auto text-center">
            {/* Top Identity Tag */}
            <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-[#111827] border border-[#1F2937] text-xs font-semibold text-[#06B6D4] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#06B6D4]" />
              <span>Web Development &amp; B2B Lead Generation Agency</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
              High-converting websites &amp; verified B2B leads{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] via-[#0EA5E9] to-[#10B981]">
                built for predictable growth.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-[#94A3B8] leading-relaxed mb-8 max-w-2xl mx-auto">
              Kelvyra is your digital growth partner—engineering fast, SEO-ready websites and supplying verified B2B prospect lists, CRM-ready data, and custom ICP research.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link href="/web-development" className="btn-primary w-full sm:w-auto px-7 py-3.5 text-base">
                <span>Web Development</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/lead-generation" className="btn-secondary w-full sm:w-auto px-7 py-3.5 text-base">
                <span>B2B Lead Generation</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/contact" className="btn-secondary w-full sm:w-auto px-6 py-3.5 text-base">
                <span>Contact Us</span>
              </Link>
            </div>

            {/* Verified Trust Anchors */}
            <div className="pt-6 border-t border-[#1F2937]/80 flex flex-wrap items-center justify-center gap-y-2 gap-x-6 text-xs text-[#64748B]">
              <span className="flex items-center gap-1.5">
                <MapPin className="w-3.5 h-3.5 text-[#06B6D4]" />
                Lucknow, Uttar Pradesh
              </span>
              <span className="flex items-center gap-1.5">
                <Globe className="w-3.5 h-3.5 text-[#06B6D4]" />
                Working Remotely Worldwide
              </span>
              <span className="flex items-center gap-1.5">
                <ShieldCheck className="w-3.5 h-3.5 text-[#10B981]" />
                Custom Project-Based Delivery
              </span>
            </div>
          </div>

          {/* Lead Engine Visual Component */}
          <div className="mt-16 sm:mt-20">
            <LeadFlowVisual />
          </div>
        </div>
      </section>

      {/* 2. SERVICE VERTICAL 01: WEB DEVELOPMENT */}
      <section className="py-24 bg-[#090D17] border-t border-[#1F2937]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
                Vertical 01 &bull; Web Development
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-3">
                Custom Websites &amp; Web Applications
              </h2>
              <p className="text-base text-[#94A3B8]">
                Engineered for sub-second speed, search visibility, and clean conversion flows—scoped independently to your exact technical requirements.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/web-development"
                className="btn-secondary text-sm py-2.5 px-5"
              >
                <span>Web Development Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?service=Web%20Development"
                className="btn-primary text-sm py-2.5 px-5"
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
      </section>

      {/* 3. SERVICE VERTICAL 02: B2B LEAD GENERATION & DATA RESEARCH */}
      <section className="py-24 bg-[#0B0F19] border-t border-[#1F2937]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-4">
            <div className="max-w-xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#10B981] bg-[#10B981]/10 px-3 py-1 rounded">
                Vertical 02 &bull; B2B Lead Generation &amp; Data Research
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-3">
                Verified B2B Leads &amp; CRM-Ready Data
              </h2>
              <p className="text-base text-[#94A3B8]">
                Accurate decision-maker prospect lists, contact enrichment, and clean spreadsheet formatting—delivered independently around your Ideal Customer Profile.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-3">
              <Link
                href="/lead-generation"
                className="btn-secondary text-sm py-2.5 px-5"
              >
                <span>Lead Generation Page</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link
                href="/contact?service=B2B%20Lead%20Generation"
                className="btn-primary text-sm py-2.5 px-5"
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
      </section>

      {/* 3. VERIFIED SELECTED WORK */}
      <section className="py-24 bg-[#0B0F19]">
        <div className="site-container">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
              Selected Work
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-4">
              Real Builds. Concrete Outcomes.
            </h2>
            <p className="text-base text-[#94A3B8]">
              We only display verified projects with actual problems solved, transparent deliverables, and production-tested code.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {SITE_CONFIG.verifiedProjects.map(project => (
              <ProjectCard key={project.id} project={project} />
            ))}
          </div>

          <div className="mt-12 text-center">
            <Link href="/work" className="btn-secondary">
              <span>View Case Studies</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>

      {/* 4. BALANCED LIGHT SECTION: WHY KELVYRA */}
      <section className="py-24 section-light border-y border-[#E2E8F0]">
        <div className="site-container">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded">
              Why Choose Kelvyra
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-3 mb-4">
              Built for Precision Across Both Services
            </h2>
            <p className="text-base text-[#475569]">
              Whether you engage us for Web Development or B2B Lead Generation &amp; Data Research, every project is executed independently with clear deliverables.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-light">
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center font-bold mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                Conversion-Ready Web Performance
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Slow, template-heavy websites lose qualified visitors. We engineer custom Next.js pages that load fast, rank cleanly, and guide prospects straight to your inquiry flow.
              </p>
            </div>

            <div className="card-light">
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center font-bold mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                Verified Decision-Maker Leads
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Unverified scraped lists hurt sender reputation. We research Founders, CEOs, and key decision-makers against your ICP and validate every contact before delivery.
              </p>
            </div>

            <div className="card-light">
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center font-bold mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                CRM-Ready &amp; Custom-Scoped
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                From deduplicated spreadsheets to integrated lead scoring and clean codebases, every engagement is custom-scoped around your goals—with zero rigid packages.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 5. STRUCTURED 4-PHASE DELIVERY */}
      <ProcessSection />

      {/* 6. HONEST FAQ SECTION */}
      <section className="py-24 bg-[#0B0F19]">
        <div className="site-container">
          <div className="max-w-2xl mx-auto text-center mb-14">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
              Transparency First
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-4">
              Frequently Asked Questions
            </h2>
            <p className="text-base text-[#94A3B8]">
              Straightforward answers about our web development, B2B lead research, custom scoping, and remote collaboration.
            </p>
          </div>

          <FaqAccordion />
        </div>
      </section>

      {/* 7. FINAL CALL TO ACTION */}
      <section className="py-20 bg-gradient-to-b from-[#090D17] to-[#0B0F19] border-t border-[#1F2937]">
        <div className="site-container">
          <div className="bg-[#111827] border border-[#1F2937] rounded-3xl p-8 sm:p-14 text-center max-w-4xl mx-auto relative overflow-hidden shadow-2xl">
            <div className="relative z-10">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
                Initiate Engagement
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 mb-4">
                Ready to grow with custom web builds &amp; verified B2B leads?
              </h2>
              <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl mx-auto mb-8 leading-relaxed">
                Tell us whether you need Web Development, B2B Lead Generation, or both. Every engagement is custom-scoped and answered within 24 business hours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/contact" className="btn-primary px-8 py-3.5 text-base">
                  <span>Open Contact Form</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <a
                  href={`mailto:${SITE_CONFIG.contact.email}`}
                  className="btn-secondary px-7 py-3.5 text-base"
                >
                  <span>Email {SITE_CONFIG.contact.email}</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
