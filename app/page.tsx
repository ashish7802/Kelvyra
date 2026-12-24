import React from 'react';
import Link from 'next/link';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  Mail,
  MapPin,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';
import LeadFlowVisual from '@/components/LeadFlowVisual';
import ProjectCard from '@/components/ProjectCard';
import ProcessSection from '@/components/ProcessSection';
import FaqAccordion from '@/components/FaqAccordion';
import SpatialHeroVisual from '@/components/SpatialHeroVisual';
import TiltCard3D from '@/components/TiltCard3D';
import { SITE_CONFIG } from '@/lib/config/site';

const AGENCY_PILLARS = [
  {
    num: '01',
    title: 'Zero Fabricated Proof',
    body: 'No invented client logos, synthetic metrics, or stock testimonials. Every claim maps to inspectable code, clear schemas, and honest deliverables.',
  },
  {
    num: '02',
    title: 'Custom Code — Zero Page Builders',
    body: 'We author every web platform in Next.js, React, TypeScript, and Tailwind CSS for fast loading, clean SEO, and long-term maintainability.',
  },
  {
    num: '03',
    title: 'Verified Email & Direct-Dial QA',
    body: 'Every B2B prospect list is manually researched, ICP-matched, email-validated (MX/SMTP), deduplicated, and enriched with verified phone numbers where available.',
  },
  {
    num: '04',
    title: 'Custom-Scoped Around Your Goals',
    body: 'Engage Web Development or B2B Lead Generation independently—scoped around exact deliverables and timelines with zero rigid lock-ins.',
  },
];

const DATA_BADGES = [
  'Work Email (SMTP QA)',
  'Verified Phone Numbers',
  'LinkedIn URLs',
  'Decision-Maker Roles',
  'Company Headcount',
  'CRM-Ready CSV / Sheets',
];

export default function HomePage() {
  const webServices = SITE_CONFIG.services.filter((s) => s.pillar === 'web-development');
  const leadGenServices = SITE_CONFIG.services.filter((s) => s.pillar === 'lead-generation');

  return (
    <div className="flex flex-col bg-[#070B14]">
      {/* 1. ASYMMETRIC EDITORIAL HERO */}
      <section className="agency-hero relative pt-32 pb-20 md:pt-40 md:pb-24">
        <div
          className="absolute -top-10 right-0 w-[640px] h-[420px] rounded-full blur-[150px] opacity-35 pointer-events-none"
          style={{
            background:
              'radial-gradient(circle, rgba(6,182,212,0.4) 0%, rgba(16,185,129,0.18) 55%, transparent 80%)',
          }}
        />

        <div className="site-container relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-10 items-center">
            {/* Left: Editorial Copy */}
            <div className="lg:col-span-7">
              <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/[0.1] text-[11px] font-mono uppercase tracking-[0.12em] text-[#CBD5E1] mb-7">
                <span className="w-2 h-2 rounded-full bg-[#10B981] shadow-[0_0_8px_rgba(16,185,129,0.85)]" />
                <span>Lucknow, IN &middot; Working Worldwide</span>
              </div>

              <h1 className="text-[2.15rem] sm:text-5xl lg:text-[4.15rem] font-extrabold tracking-[-0.038em] text-white leading-[1.06] mb-6">
                Web systems &amp;{' '}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#22D3EE] via-[#38BDF8] to-[#34D399]">
                  verified B2B data
                </span>{' '}
                built for serious growth.
              </h1>

              <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-xl mb-9">
                Kelvyra operates two focused practices: custom Next.js web engineering and verified B2B lead generation &amp; data research—scoped cleanly around your revenue goals.
              </p>

              <div className="flex flex-col sm:flex-row sm:items-center gap-3.5 mb-10">
                <Link
                  href="/start-a-project"
                  className="btn-primary px-7 py-3.5 text-sm sm:text-base"
                >
                  <span>Start a Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <Link
                  href="/services"
                  className="btn-secondary px-7 py-3.5 text-sm sm:text-base"
                >
                  <span>Explore Capabilities</span>
                </Link>
              </div>

              {/* Quiet hairline facts */}
              <div className="pt-6 border-t border-white/[0.08] grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-[#94A3B8]">
                <div className="flex items-center gap-2">
                  <MapPin className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                  <span>Based in Lucknow, India</span>
                </div>
                <div className="flex items-center gap-2">
                  <Globe className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                  <span>Remote Global Delivery</span>
                </div>
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#34D399] shrink-0" />
                  <span>24h Inquiry Response SLA</span>
                </div>
              </div>
            </div>

            {/* Right: Interactive 3D Spatial Dual-Stack */}
            <div className="lg:col-span-5">
              <SpatialHeroVisual />
            </div>
          </div>
        </div>
      </section>

      {/* 2. BENTO CAPABILITIES MATRIX */}
      <section className="py-24 bg-[#070B14]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="agency-eyebrow">Capabilities Matrix</span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-4 tracking-tight leading-[1.08]">
                Two sharp disciplines. Zero agency bloat.
              </h2>
            </div>
            <Link href="/services" className="btn-secondary text-sm self-start md:self-auto">
              <span>All Services</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
            {/* Web Development Bento Column */}
            <TiltCard3D
              accent="cyan"
              maxTilt={3.5}
              className="lg:col-span-6 rounded-3xl border border-white/[0.09] bg-[#0B1120] overflow-hidden"
            >
              <div className="p-7 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-6 pb-5 border-b border-white/[0.07]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/25 flex items-center justify-center text-[#22D3EE]">
                      <Code2 className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#22D3EE] block">
                        Vertical 01
                      </span>
                      <h3 className="text-xl font-bold text-white">Web Development</h3>
                    </div>
                  </div>
                  <Link
                    href="/web-development"
                    className="text-xs font-mono text-[#94A3B8] hover:text-[#22D3EE] transition-colors"
                  >
                    Open &rarr;
                  </Link>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {webServices.map((service, idx) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      className="py-4 flex items-start justify-between gap-4 group"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="text-[11px] font-mono text-[#64748B] pt-1">
                          0{idx + 1}
                        </span>
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-[#22D3EE] transition-colors">
                            {service.title}
                          </h4>
                          <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#475569] group-hover:text-[#22D3EE] shrink-0 mt-1 transition-colors" />
                    </Link>
                  ))}
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.07]">
                <Link
                  href="/contact?service=Web%20Development"
                  className="btn-primary w-full justify-center text-sm"
                >
                  <span>Scope a Web Project</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </div>
              </div>
            </TiltCard3D>

            {/* Lead Generation Bento Column */}
            <TiltCard3D
              accent="emerald"
              maxTilt={3.5}
              className="lg:col-span-6 rounded-3xl border border-white/[0.09] bg-[#0B1120] overflow-hidden"
            >
              <div className="p-7 sm:p-8 flex flex-col justify-between h-full">
              <div>
                <div className="flex items-center justify-between mb-6 pb-5 border-b border-white/[0.07]">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-[#10B981]/10 border border-[#10B981]/25 flex items-center justify-center text-[#34D399]">
                      <Database className="w-5 h-5" />
                    </div>
                    <div>
                      <span className="text-[10px] font-mono uppercase tracking-widest text-[#34D399] block">
                        Vertical 02
                      </span>
                      <h3 className="text-xl font-bold text-white">B2B Lead &amp; Data Research</h3>
                    </div>
                  </div>
                  <Link
                    href="/lead-generation"
                    className="text-xs font-mono text-[#94A3B8] hover:text-[#34D399] transition-colors"
                  >
                    Open &rarr;
                  </Link>
                </div>

                <div className="divide-y divide-white/[0.06]">
                  {leadGenServices.map((service, idx) => (
                    <Link
                      key={service.id}
                      href={`/services/${service.slug}`}
                      className="py-4 flex items-start justify-between gap-4 group"
                    >
                      <div className="flex items-start gap-3.5">
                        <span className="text-[11px] font-mono text-[#64748B] pt-1">
                          0{idx + 1}
                        </span>
                        <div>
                          <h4 className="text-sm sm:text-base font-semibold text-white group-hover:text-[#34D399] transition-colors">
                            {service.title}
                          </h4>
                          <p className="text-xs text-[#94A3B8] mt-1 leading-relaxed">
                            {service.shortDescription}
                          </p>
                        </div>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[#475569] group-hover:text-[#34D399] shrink-0 mt-1 transition-colors" />
                    </Link>
                  ))}
                </div>

                {/* Verified Output Fields Box */}
                <div className="mt-6 rounded-2xl bg-[#070B14] border border-white/[0.07] p-5">
                  <div className="flex items-center justify-between mb-3">
                    <span className="text-[11px] font-mono uppercase tracking-widest text-[#34D399] flex items-center gap-1.5">
                      <PhoneCall className="w-3.5 h-3.5" />
                      Included Output Standards
                    </span>
                    <span className="text-[10px] font-mono text-[#64748B]">Deduplicated</span>
                  </div>
                  <div className="flex flex-wrap gap-2">
                    {DATA_BADGES.map((badge) => (
                      <span
                        key={badge}
                        className="inline-flex items-center gap-1.5 text-[11px] text-[#E2E8F0] bg-white/[0.04] border border-white/[0.08] px-2.5 py-1 rounded-md"
                      >
                        <CheckCircle2 className="w-3 h-3 text-[#10B981]" />
                        {badge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="pt-6 mt-6 border-t border-white/[0.07]">
                <Link
                  href="/contact?service=B2B%20Lead%20Generation"
                  className="btn-secondary w-full justify-center text-sm border-[#10B981]/30 hover:border-[#10B981]/60"
                >
                  <span>Request Custom Lead List</span>
                  <ArrowRight className="w-4 h-4 text-[#34D399]" />
                </Link>
              </div>
              </div>
            </TiltCard3D>
          </div>
        </div>
      </section>

      {/* 3. INTERACTIVE PIPELINE WINDOW */}
      <section className="section-band py-24">
        <div className="site-container">
          <div className="max-w-2xl mb-10">
            <span className="agency-eyebrow">Interactive Preview</span>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-3 tracking-tight">
              Inside our delivery pipeline
            </h2>
            <p className="text-sm sm:text-base text-[#94A3B8]">
              Toggle between both verticals to see every stage from kickoff to verified handoff.
            </p>
          </div>

          <div className="rounded-2xl border border-white/[0.1] overflow-hidden shadow-[0_32px_80px_-28px_rgba(0,0,0,0.9)]">
            <div className="bg-[#070B14] border-b border-white/[0.07] px-5 py-3 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="w-2.5 h-2.5 rounded-full bg-[#334155]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#334155]" />
                <span className="w-2.5 h-2.5 rounded-full bg-[#334155]" />
              </div>
              <span className="text-[11px] font-mono text-[#64748B]">
                kelvyra.in / workflow
              </span>
              <span className="text-[10px] font-mono text-[#34D399] uppercase tracking-wider">
                Live
              </span>
            </div>
            <LeadFlowVisual />
          </div>
        </div>
      </section>

      {/* 4. SWISS EDITORIAL LIGHT BAND: WHY KELVYRA */}
      <section className="section-light py-24 border-b border-[#E2E8F0]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <span className="inline-flex items-center gap-2 text-[11px] font-mono font-bold uppercase tracking-[0.1em] text-[#0369A1] bg-[#E0F2FE] border border-[#BAE6FD] px-3.5 py-1.5 rounded-full">
                Why Kelvyra
              </span>
              <h2 className="text-3xl sm:text-5xl font-extrabold text-[#0F172A] mt-5 mb-5 tracking-[-0.03em] leading-[1.08]">
                Built on verification, not vanity metrics.
              </h2>
              <p className="text-sm sm:text-base text-[#475569] leading-relaxed mb-7">
                Most agencies sell recycled templates or unverified contact dumps. We focus on clean engineering, accurate B2B data, and direct accountability from day one.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 text-sm font-bold text-[#0F172A] hover:text-[#0284C7] transition-colors"
              >
                <span>Read our agency overview</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="lg:col-span-7 divide-y divide-[#CBD5E1]/80 border-t border-b border-[#CBD5E1]/80">
              {AGENCY_PILLARS.map((item) => (
                <div key={item.num} className="py-7 flex items-start gap-6">
                  <span className="font-mono text-sm font-bold text-[#0284C7] pt-1 shrink-0">
                    {item.num}
                  </span>
                  <div>
                    <h3 className="text-xl font-bold text-[#0F172A] mb-2 tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-sm text-[#475569] leading-relaxed">{item.body}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 5. SELECTED REFERENCE ARCHITECTURES */}
      <section className="py-24 bg-[#070B14]">
        <div className="site-container">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
            <div className="max-w-2xl">
              <span className="agency-eyebrow">Reference Architectures</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-3 tracking-tight">
                Real builds. Inspectable standards.
              </h2>
              <p className="text-sm sm:text-base text-[#94A3B8]">
                Internal reference architectures and product demonstrations built by Kelvyra to showcase clean engineering and lead workflows.
              </p>
            </div>
            <Link href="/work" className="btn-secondary text-sm self-start md:self-auto">
              <span>View All Architectures</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-7">
            {SITE_CONFIG.verifiedProjects.map((project, idx) => (
              <TiltCard3D
                key={project.id}
                accent={idx % 2 === 0 ? 'cyan' : 'emerald'}
                maxTilt={4}
                className="rounded-2xl overflow-hidden"
              >
                <ProjectCard project={project} />
              </TiltCard3D>
            ))}
          </div>
        </div>
      </section>

      {/* 6. STRUCTURED 4-PHASE DELIVERY */}
      <ProcessSection />

      {/* 7. SPLIT FAQ SECTION */}
      <section className="py-24 bg-[#070B14]">
        <div className="site-container">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-4 lg:sticky lg:top-28">
              <span className="agency-eyebrow">FAQ</span>
              <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-4 mb-4 tracking-tight leading-[1.12]">
                Straight answers before you reach out.
              </h2>
              <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
                Still have a specific requirement around web architecture or B2B prospect volume? Email us directly.
              </p>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:text-[#67E8F9] transition-colors"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </div>
            <div className="lg:col-span-8">
              <FaqAccordion />
            </div>
          </div>
        </div>
      </section>

      {/* 8. CLOSING CTA */}
      <section className="pb-24 pt-4 bg-[#070B14]">
        <div className="site-container">
          <div className="agency-cta-panel p-7 sm:p-14 lg:p-16 text-center">
            <span className="agency-eyebrow">Start an Engagement</span>
            <h2 className="text-3xl sm:text-5xl font-extrabold text-white mt-5 mb-4 tracking-tight leading-[1.08] max-w-3xl mx-auto">
              Ready to build something serious with Kelvyra?
            </h2>
            <p className="text-sm sm:text-lg text-[#94A3B8] max-w-xl mx-auto mb-9 leading-relaxed">
              Share your Web Development brief, B2B ICP criteria, or both—every inquiry receives a direct response within 24 business hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href="/start-a-project"
                className="btn-primary px-8 py-3.5 text-sm sm:text-base w-full sm:w-auto"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="btn-secondary px-7 py-3.5 text-sm sm:text-base w-full sm:w-auto"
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
