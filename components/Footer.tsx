'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Mail, MapPin, ShieldCheck, Clock, Globe } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';

export default function Footer() {
  const pathname = usePathname();

  // Don't render public footer on admin screens
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <footer className="bg-[#070A11] border-t border-[#1F2937] pt-16 pb-12 text-[#94A3B8]">
      <div className="site-container">
        {/* Main Footer Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 lg:gap-8 pb-14 border-b border-[#1F2937]">
          {/* Brand Column (Span 2) */}
          <div className="lg:col-span-2 flex flex-col gap-4">
            <Link
              href="/"
              className="inline-flex items-center w-fit group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-lg"
              aria-label="Kelvyra Home"
            >
              <span className="flex flex-col leading-none select-none">
                <span className="font-[family-name:var(--font-display)] font-extrabold text-[1.4rem] tracking-[-0.04em] bg-gradient-to-b from-white via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent transition-opacity group-hover:opacity-95">
                  Kelvyra
                  <span className="inline-block ml-[1px] bg-gradient-to-tr from-[#06B6D4] to-[#22D3EE] bg-clip-text text-transparent drop-shadow-[0_0_8px_rgba(6,182,212,0.55)]">
                    .
                  </span>
                </span>
                <span className="font-mono text-[8px] font-semibold tracking-[0.38em] uppercase text-[#64748B] group-hover:text-[#94A3B8] transition-colors mt-[3px] pl-[1px]">
                  Agency
                </span>
              </span>
            </Link>
            <p className="text-sm text-[#94A3B8] max-w-sm leading-relaxed mt-1">
              {SITE_CONFIG.tagline}
            </p>
            <div className="flex flex-col gap-2 mt-2 text-xs text-[#64748B]">
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
                <span>{SITE_CONFIG.headquarters.formatted}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5 text-[#06B6D4] shrink-0" />
                <span>Working remotely across India & worldwide</span>
              </div>
            </div>
            <div className="flex items-center gap-3 mt-3">
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="w-9 h-9 rounded-md bg-[#111827] border border-[#1F2937] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#06B6D4] transition-colors"
                aria-label="Email Kelvyra"
              >
                <Mail className="w-4 h-4" />
              </a>
              <a
                href={SITE_CONFIG.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-md bg-[#111827] border border-[#1F2937] flex items-center justify-center text-[#94A3B8] hover:text-white hover:border-[#06B6D4] transition-colors"
                aria-label="Kelvyra on LinkedIn"
              >
                <Globe className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Column 2: Capabilities & Services */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Services</h4>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/web-development#conversion-focused-websites" className="hover:text-white transition-colors">
                  Conversion Websites
                </Link>
              </li>
              <li>
                <Link href="/web-development#custom-web-applications" className="hover:text-white transition-colors">
                  Custom Web Apps
                </Link>
              </li>
              <li>
                <Link href="/web-development#ecommerce-development" className="hover:text-white transition-colors">
                  eCommerce Platforms
                </Link>
              </li>
              <li>
                <Link href="/lead-generation#verified-b2b-prospect-lists" className="hover:text-white transition-colors">
                  Verified B2B Prospect Lists
                </Link>
              </li>
              <li>
                <Link href="/lead-generation#b2b-data-entry-cleaning" className="hover:text-white transition-colors">
                  Data Cleaning &amp; CRM Prep
                </Link>
              </li>
              <li>
                <Link href="/lead-generation#custom-icp-lead-research" className="hover:text-white transition-colors">
                  Custom ICP Lead Research
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Agency */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Agency</h4>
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
                  Insights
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

          {/* Column 4: Legal & Standards */}
          <div>
            <h4 className="text-sm font-semibold text-white tracking-wider uppercase mb-4">Commitment</h4>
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
              <li className="pt-2 text-xs text-[#64748B] flex items-start gap-1.5 leading-relaxed">
                <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                <span>Zero spam, zero fake reviews, enterprise privacy standards.</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#64748B]">
          <p>
            &copy; {SITE_CONFIG.founded} Kelvyra. All rights reserved. Web Development &amp; B2B Lead Generation agency headquartered in Lucknow, Uttar Pradesh, India.
          </p>
          <div className="flex items-center gap-6">
            <Link href="/privacy" className="hover:text-[#94A3B8] transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-[#94A3B8] transition-colors">
              Terms
            </Link>
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="hover:text-[#94A3B8] transition-colors">
              {SITE_CONFIG.contact.email}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
