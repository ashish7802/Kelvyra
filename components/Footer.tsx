'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { ArrowRight, Mail, MapPin, ShieldCheck, Clock, Globe } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';

export default function Footer() {
  const pathname = usePathname();

  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) {
    return null;
  }

  return (
    <footer className="bg-[#05080F] border-t border-white/[0.08] text-[#94A3B8]">
      {/* Top Quick Inquiry Strip */}
      <div className="border-b border-white/[0.06]">
        <div className="site-container py-8 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-white">
              Have a project scope or B2B prospect list in mind?
            </p>
            <p className="text-xs text-[#94A3B8] mt-0.5">
              Direct response within 24 business hours. Available exclusively for businesses in India (no international clients).
            </p>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <Link href="/start-a-project" className="btn-primary text-xs py-2.5 px-5 rounded-full">
              <span>Start a Project</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <a
              href={`mailto:${SITE_CONFIG.contact.email}`}
              className="btn-secondary text-xs py-2.5 px-4 rounded-full"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>{SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Footer Grid */}
      <div className="site-container pt-14 pb-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-12 border-b border-white/[0.07]">
          {/* Brand Column (Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center w-fit group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-lg"
            >
              <span className="flex flex-col leading-none select-none">
                <span className="font-[family-name:var(--font-display)] font-extrabold text-[1.45rem] tracking-[-0.04em] bg-gradient-to-b from-white via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent transition-opacity group-hover:opacity-95">
                  Kelvyra
                  <span className="inline-block ml-[1px] bg-gradient-to-tr from-[#06B6D4] to-[#22D3EE] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(6,182,212,0.55)]">
                    .
                  </span>
                </span>
                <span className="font-mono text-[8px] font-semibold tracking-[0.38em] uppercase text-[#94A3B8] group-hover:text-white transition-colors mt-[3px] pl-[1px]">
                  Agency
                </span>
              </span>
              <span className="sr-only"> — Home</span>
            </Link>

            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed mt-1">
              {SITE_CONFIG.tagline}
            </p>

            <div className="flex flex-col gap-2 mt-1 text-xs text-[#94A3B8]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                <span>{SITE_CONFIG.headquarters.formatted}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
                <span>Exclusively serving businesses in India (no international projects)</span>
              </div>
            </div>

            <div className="flex items-center gap-2.5 mt-2">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#06B6D4]/50 transition-colors"
                aria-label="Email Kelvyra"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-lg bg-white/[0.04] border border-white/[0.09] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#06B6D4]/50 transition-colors"
                aria-label="Kelvyra on LinkedIn"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Capabilities */}
          <div>
            <p className="text-[11px] font-mono font-semibold text-white tracking-[0.14em] uppercase mb-4">
              Capabilities
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/services/conversion-focused-websites" className="hover:text-white transition-colors">
                  Conversion Websites
                </Link>
              </li>
              <li>
                <Link href="/services/custom-web-applications" className="hover:text-white transition-colors">
                  Custom Web Apps
                </Link>
              </li>
              <li>
                <Link href="/services/ecommerce-development" className="hover:text-white transition-colors">
                  eCommerce Platforms
                </Link>
              </li>
              <li>
                <Link href="/services/verified-b2b-prospect-lists" className="hover:text-white transition-colors">
                  Verified Prospect Lists
                </Link>
              </li>
              <li>
                <Link href="/services/b2b-data-entry-cleaning" className="hover:text-white transition-colors">
                  Data Cleaning &amp; CRM Prep
                </Link>
              </li>
              <li>
                <Link href="/services/custom-icp-lead-research" className="hover:text-white transition-colors">
                  Custom ICP Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Agency */}
          <div>
            <p className="text-[11px] font-mono font-semibold text-white tracking-[0.14em] uppercase mb-4">
              Agency
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/about" className="hover:text-white transition-colors">
                  About Kelvyra
                </Link>
              </li>
              <li>
                <Link href="/work" className="hover:text-white transition-colors">
                  Selected Work
                </Link>
              </li>
              <li>
                <Link href="/blog" className="hover:text-white transition-colors">
                  Blog &amp; Insights
                </Link>
              </li>
              <li>
                <Link href="/start-a-project" className="hover:text-white transition-colors">
                  Start a Project
                </Link>
              </li>
              <li>
                <Link href="/contact" className="hover:text-white transition-colors">
                  Contact Agency
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Commitment */}
          <div>
            <p className="text-[11px] font-mono font-semibold text-white tracking-[0.14em] uppercase mb-4">
              Standards
            </p>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/privacy" className="hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
              <li className="pt-2 text-xs text-[#94A3B8] flex items-start gap-2 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span>Zero fake proof, verified data standards, strict confidentiality.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#94A3B8]">
          <p>
            &copy; {SITE_CONFIG.founded} Kelvyra. All rights reserved. Web Development &amp; B2B Lead Generation agency headquartered in Lucknow, India.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#CBD5E1] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#CBD5E1] transition-colors">
              Terms
            </Link>
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-[#CBD5E1] transition-colors">
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
