import React, { Suspense } from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { Mail, Globe, MapPin, Clock, ArrowRight, ShieldCheck } from 'lucide-react';
import QuickContactForm from '@/components/QuickContactForm';
import { SITE_CONFIG } from '@/lib/config/site';

export const metadata: Metadata = {
  title: 'Contact — Web Development & B2B Lead Generation',
  description:
    'Contact Kelvyra for custom Web Development, B2B Lead Generation & Data Research, or both. Reach us via email or our contact form for a custom project scope.',
  openGraph: {
    title: 'Contact — Web Development & B2B Lead Generation',
    description:
      'Get in touch with Kelvyra for custom websites, web applications, verified B2B prospect lists, and CRM-ready data research.',
    type: 'website',
  },
};

export default function ContactPage() {
  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        <div className="max-w-3xl mx-auto text-center mb-14">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Direct Communications
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Contact Kelvyra
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Looking for custom Web Development, verified B2B Lead Generation &amp; Data Research, or both? Reach out directly via our contact form or email.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 max-w-5xl mx-auto">
          {/* Left Column: Direct Contact Details & Scoping CTA */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-8">
            <div className="space-y-6">
              <div className="card-studio">
                <h3 className="text-lg font-bold text-white mb-4">Studio Coordinates</h3>
                <div className="space-y-4 text-sm">
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-[#06B6D4] shrink-0 mt-1" />
                    <div>
                      <span className="text-xs text-[#64748B] block uppercase tracking-wider">Direct Email</span>
                      <a
                        href={`mailto:${SITE_CONFIG.contact.email}`}
                        className="text-white hover:text-[#06B6D4] font-medium transition-colors"
                      >
                        {SITE_CONFIG.contact.email}
                      </a>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <MapPin className="w-4 h-4 text-[#06B6D4] shrink-0 mt-1" />
                    <div>
                      <span className="text-xs text-[#64748B] block uppercase tracking-wider">Headquarters</span>
                      <span className="text-white font-medium">{SITE_CONFIG.headquarters.formatted}</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Clock className="w-4 h-4 text-[#06B6D4] shrink-0 mt-1" />
                    <div>
                      <span className="text-xs text-[#64748B] block uppercase tracking-wider">Communication Response</span>
                      <span className="text-white font-medium">Remote Operations &bull; Inquiries acknowledged within 24 business hours</span>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <Globe className="w-4 h-4 text-[#06B6D4] shrink-0 mt-1" />
                    <div>
                      <span className="text-xs text-[#64748B] block uppercase tracking-wider">LinkedIn</span>
                      <a
                        href={SITE_CONFIG.contact.linkedin}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#06B6D4] hover:underline"
                      >
                        linkedin.com/company/kelvyra
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              {/* Start a Project Box */}
              <div className="bg-[#0E1526] border border-[#06B6D4]/30 rounded-2xl p-6">
                <span className="text-xs font-mono font-semibold text-[#06B6D4] uppercase block mb-1">
                  Planning a new build?
                </span>
                <h4 className="text-base font-bold text-white mb-2">
                  Use our Structured Intake Engine
                </h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed mb-4">
                  For comprehensive web development or B2B lead research proposals and custom scoping, submit via our multi-step project form.
                </p>
                <Link href="/start-a-project" className="btn-primary w-full justify-center text-xs py-2.5">
                  <span>Open Scoping Form</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </div>

            <div className="text-xs text-[#64748B] flex items-center gap-2">
              <ShieldCheck className="w-4 h-4 text-[#10B981]" />
              <span>We never share client details or send unsolicited marketing emails.</span>
            </div>
          </div>

          {/* Right Column: Quick Contact Form */}
          <div className="lg:col-span-7">
            <div className="card-studio p-8">
              <div className="mb-6">
                <h3 className="text-xl font-bold text-white mb-1">Send a Message</h3>
                <p className="text-xs text-[#94A3B8]">
                  Select your service interest below and our team will reply within 24 business hours.
                </p>
              </div>
              <Suspense fallback={<div className="h-96 animate-pulse rounded-xl bg-[#111827]" />}>
                <QuickContactForm />
              </Suspense>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
