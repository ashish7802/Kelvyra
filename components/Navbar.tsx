'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight, Mail } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 18);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  if (pathname.startsWith('/admin') || pathname.startsWith('/auth')) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#070B14]/88 backdrop-blur-xl border-b border-white/[0.08] shadow-[0_12px_40px_-20px_rgba(0,0,0,0.85)] py-3'
          : 'bg-[#070B14]/55 backdrop-blur-md border-b border-transparent py-4'
      }`}
    >
      <div className="site-container flex items-center justify-between gap-4">
        {/* Pure Typographic Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-lg px-1 py-0.5 shrink-0"
        >
          <span className="flex flex-col leading-none select-none">
            <span className="font-[family-name:var(--font-display)] font-extrabold text-[1.35rem] tracking-[-0.04em] bg-gradient-to-b from-white via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent transition-opacity group-hover:opacity-95">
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

        {/* Floating Pill Desktop Navigation (lg+ so tablets never crowd) */}
        <nav
          className="hidden lg:flex items-center gap-1 p-1 rounded-full bg-white/[0.03] border border-white/[0.08] backdrop-blur-md"
          aria-label="Main Navigation"
        >
          {SITE_CONFIG.nav.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-[13px] font-medium px-3.5 py-1.5 rounded-full whitespace-nowrap transition-all focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] ${
                  isActive
                    ? 'bg-white/[0.1] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.12)]'
                    : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.04]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Action */}
        <div className="hidden lg:flex items-center gap-3 shrink-0">
          <Link href="/start-a-project" className="btn-primary text-xs sm:text-sm py-2.5 px-5 rounded-full">
            <span>Start a Project</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </Link>
        </div>

        {/* Mobile & Tablet Hamburger */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="lg:hidden p-2.5 text-[#CBD5E1] hover:text-white bg-white/[0.04] border border-white/[0.1] rounded-lg focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] min-h-[44px] min-w-[44px] flex items-center justify-center"
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
        </button>
      </div>

      {/* Mobile & Tablet Drawer */}
      {isMobileMenuOpen && (
        <div className="lg:hidden bg-[#070B14]/98 backdrop-blur-xl border-b border-white/[0.08] px-5 sm:px-8 py-6 shadow-2xl max-h-[calc(100vh-72px)] overflow-y-auto">
          <nav className="flex flex-col gap-1" aria-label="Mobile Navigation">
            {SITE_CONFIG.nav.map((item) => {
              const isActive =
                pathname === item.href ||
                (item.href !== '/' && pathname.startsWith(item.href));
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`text-base font-medium px-3 py-3 rounded-xl transition-colors ${
                    isActive
                      ? 'bg-white/[0.08] text-white'
                      : 'text-[#CBD5E1] hover:bg-white/[0.04] hover:text-white'
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}
            <div className="pt-4 mt-3 border-t border-white/[0.08] flex flex-col gap-2.5">
              <Link
                href="/start-a-project"
                className="btn-primary w-full justify-center py-3 rounded-xl"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="btn-secondary w-full justify-center py-2.5 text-xs rounded-xl"
              >
                <Mail className="w-3.5 h-3.5" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
