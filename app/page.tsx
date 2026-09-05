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
              <span>IT Custom Software &amp; Conversion Systems Studio</span>
            </div>

            {/* Main Headline */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold tracking-tight text-white mb-6 leading-[1.15]">
              Websites and AI lead systems that{' '}
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#06B6D4] via-[#0EA5E9] to-[#10B981]">
                turn traffic into customers.
              </span>
            </h1>

            {/* Subheading */}
            <p className="text-lg sm:text-xl text-[#94A3B8] leading-relaxed mb-8 max-w-2xl mx-auto">
              We design and engineer fast, SEO-ready Next.js web applications connected to automated lead capture, deterministic qualification scoring, and instant sales dispatch.
            </p>

            {/* Action CTAs */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <Link href="/start-a-project" className="btn-primary w-full sm:w-auto px-8 py-3.5 text-base">
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/services" className="btn-secondary w-full sm:w-auto px-7 py-3.5 text-base">
                <span>View All Services</span>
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
                Zero Fabricated Metrics
              </span>
            </div>
          </div>

          {/* Lead Engine Visual Component */}
          <div className="mt-16 sm:mt-20">
            <LeadFlowVisual />
          </div>
        </div>
      </section>

      {/* 2. SERVICES OVERVIEW */}
      <section className="py-24 bg-[#090D17] border-t border-[#1F2937]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-14 gap-4">
            <div className="max-w-xl">
              <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
                Core Capabilities
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-3">
                Engineered for Commercial Impact
              </h2>
              <p className="text-base text-[#94A3B8]">
                Every engagement is tailored to solve specific business friction, accelerate loading speeds, and systematically capture inbound demand.
              </p>
            </div>
            <Link
              href="/services"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#06B6D4] hover:text-[#0EA5E9]"
            >
              <span>Explore full service specifications</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {SITE_CONFIG.services.map(service => (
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

      {/* 4. BALANCED LIGHT SECTION: THE VALUE PROPOSITION */}
      <section className="py-24 section-light border-y border-[#E2E8F0]">
        <div className="site-container">
          <div className="max-w-2xl mx-auto text-center mb-16">
            <span className="text-xs font-mono font-bold uppercase tracking-wider text-[#0284C7] bg-[#E0F2FE] px-3 py-1 rounded">
              Commercial Logic
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-[#0F172A] mt-3 mb-4">
              Why Traditional Websites Fail to Generate Leads
            </h2>
            <p className="text-base text-[#475569]">
              Most agency websites are built as static brochures. Without conversion architecture and intake scoring, expensive marketing traffic bounces away uncaptured.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="card-light">
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center font-bold mb-4">
                01
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                Sub-Second Core Web Vitals
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Slow page loads degrade search rankings and increase mobile bounce rates. We engineer static and server-rendered Next.js pages that load in under 800ms.
              </p>
            </div>

            <div className="card-light">
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center font-bold mb-4">
                02
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                Multi-Step Lead Qualification
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Generic 2-field contact forms deliver spam and tire-kickers. Our multi-step intake flows capture real project scope, timeline, and investment readiness.
              </p>
            </div>

            <div className="card-light">
              <div className="w-10 h-10 rounded-lg bg-[#E0F2FE] text-[#0284C7] flex items-center justify-center font-bold mb-4">
                03
              </div>
              <h3 className="text-lg font-bold text-[#0F172A] mb-2">
                Automated Triage &amp; Alerts
              </h3>
              <p className="text-sm text-[#475569] leading-relaxed">
                Every enquiry is deterministically scored (0-100) and immediately dispatched via Resend and Supabase so your team closes high-intent prospects in hours.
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
              Straightforward answers about our engineering process, pricing models, timelines, and remote collaboration.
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
                Ready to turn your traffic into customers?
              </h2>
              <p className="text-base sm:text-lg text-[#94A3B8] max-w-xl mx-auto mb-8 leading-relaxed">
                Submit your project specifications through our structured intake engine to receive a tailored scope and timeline within 24 business hours.
              </p>
              <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
                <Link href="/start-a-project" className="btn-primary px-8 py-3.5 text-base">
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link href="/contact" className="btn-secondary px-7 py-3.5 text-base">
                  <span>Send Direct Question</span>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
