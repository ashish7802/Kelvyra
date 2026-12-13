import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, MapPin, Globe, ShieldCheck, CheckCircle2 } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'About — Web Development & B2B Lead Generation Agency',
  description:
    'Kelvyra is an independent digital growth agency headquartered in Lucknow, Uttar Pradesh, India, founded in 2026. We deliver custom Web Development and verified B2B Lead Generation & Data Research worldwide.',
  openGraph: {
    title: 'About — Web Development & B2B Lead Generation Agency',
    description:
      'Custom Web Development and verified B2B Lead Generation & Data Research, built with transparency and engineering rigor.',
    type: 'website',
  },
};

export default function AboutPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-16">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Studio Identity
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Built on Engineering Discipline &amp; Total Transparency
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Kelvyra is an independent digital growth agency founded in 2026. We pair custom Web Development with verified B2B Lead Generation &amp; Data Research to help businesses grow both inbound and outbound pipeline.
          </p>
        </div>

        {/* Fact Sheet Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="card-studio">
            <div className="w-10 h-10 rounded-lg bg-[#06B6D4]/10 text-[#06B6D4] flex items-center justify-center mb-4">
              <MapPin className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono uppercase text-[#64748B] block mb-1">Headquarters</span>
            <h3 className="text-lg font-bold text-white mb-2">{SITE_CONFIG.headquarters.formatted}</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Operating from the capital of Uttar Pradesh, India, with modern engineering infrastructure and global remote collaboration.
            </p>
          </div>

          <div className="card-studio">
            <div className="w-10 h-10 rounded-lg bg-[#0EA5E9]/10 text-[#0EA5E9] flex items-center justify-center mb-4">
              <Globe className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono uppercase text-[#64748B] block mb-1">Operating Model</span>
            <h3 className="text-lg font-bold text-white mb-2">Remote-First Delivery</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              We partner directly with founders, marketing leaders, and businesses across India, North America, Europe, and worldwide.
            </p>
          </div>

          <div className="card-studio">
            <div className="w-10 h-10 rounded-lg bg-[#10B981]/10 text-[#10B981] flex items-center justify-center mb-4">
              <ShieldCheck className="w-5 h-5" />
            </div>
            <span className="text-xs font-mono uppercase text-[#64748B] block mb-1">Company Founding</span>
            <h3 className="text-lg font-bold text-white mb-2">Founded in {SITE_CONFIG.founded}</h3>
            <p className="text-xs text-[#94A3B8] leading-relaxed">
              Focused from day one on solving the disconnect between static marketing websites and revenue-generating lead pipelines.
            </p>
          </div>
        </div>

        {/* Studio Philosophy & Principles */}
        <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl p-8 sm:p-12 mb-16">
          <div className="max-w-2xl mb-8">
            <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
              Operating Principles
            </span>
            <h2 className="text-2xl sm:text-3xl font-bold text-white mt-3 mb-2">
              Why We Rejected the Traditional Agency Model
            </h2>
            <p className="text-sm text-[#94A3B8]">
              Most agencies sell bloated templates or unverified lead lists that stall growth. Here is how we do things differently:
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 text-sm">
            <div className="space-y-3">
              <h4 className="font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                Zero Fabricated Proof
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                We refuse to invent fake client logos, synthetic revenue statistics, or stock-photo testimonials. Our reputation is built strictly on verified code quality, transparent deliverables, and honest client communication.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                Systems Over Brochures
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                A website that doesn’t capture and qualify leads is an overhead expense. We build websites as operational systems—incorporating deterministic lead scoring, spam defense, and instant sales triage.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                Clean Code Architecture
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                Every project is authored in modern TypeScript, Next.js App Router, and Tailwind CSS. We avoid slow visual builders, bloated third-party plugins, and unnecessary dependencies that hurt page speeds.
              </p>
            </div>

            <div className="space-y-3">
              <h4 className="font-bold text-white flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-[#10B981]" />
                Direct Specialist Access
              </h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed">
                You work directly with senior engineers and B2B data researchers, not outsourced junior contractors. Your web or lead research scope is executed with rigor from day one.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom CTA */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-3">
            Ready to work with a transparent web &amp; B2B data partner?
          </h3>
          <p className="text-sm text-[#94A3B8] max-w-lg mx-auto mb-6">
            Share your Web Development or B2B Lead Generation goals via our contact form or email—every project is custom-scoped.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary">
              <span>Contact Kelvyra</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="btn-secondary">
              <span>Email {SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
