'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Menu, X, ArrowRight } from 'lucide-react';
import { SITE_CONFIG } from '@/lib/config/site';

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const pathname = usePathname();

  // Handle scroll detection for background blur adjustment
  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [pathname]);

  // Don't render public navbar on dedicated admin screens
  if (pathname.startsWith('/admin')) {
    return null;
  }

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-200 ${
        isScrolled
          ? 'bg-[#0B0F19]/90 backdrop-blur-md border-b border-[#1F2937] shadow-lg shadow-black/20 py-3.5'
          : 'bg-[#0B0F19]/60 backdrop-blur-sm border-b border-transparent py-5'
      }`}
    >
      <div className="site-container flex items-center justify-between">
        {/* Brand Wordmark */}
        <Link
          href="/"
          className="inline-flex items-center group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-lg px-1 py-0.5"
          aria-label="Kelvyra Home"
        >
          <span className="flex flex-col leading-none select-none">
            <span className="font-[family-name:var(--font-display)] font-extrabold text-[1.35rem] tracking-[-0.04em] bg-gradient-to-b from-white via-[#F1F5F9] to-[#CBD5E1] bg-clip-text text-transparent transition-opacity group-hover:opacity-95">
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

        {/* Desktop Navigation Links */}
        <nav className="hidden md:flex items-center gap-7" aria-label="Main Navigation">
          {SITE_CONFIG.nav.map(item => {
            const isActive = pathname === item.href || (item.href !== '/' && pathname.startsWith(item.href));
            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm font-medium transition-colors py-1 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded ${
                  isActive
                    ? 'text-[#06B6D4] font-semibold'
                    : 'text-[#94A3B8] hover:text-[#F8FAFC]'
                }`}
              >
                {item.label}
              </Link>
            );
          })}
        </nav>

        {/* Primary Action Button */}
        <div className="hidden md:flex items-center gap-4">
          <Link
            href="/start-a-project"
            className="btn-primary"
          >
            <span>Start a Project</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Mobile Hamburger Toggle */}
        <button
          type="button"
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="md:hidden p-2 text-[#94A3B8] hover:text-white focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-md"
          aria-expanded={isMobileMenuOpen}
          aria-label={isMobileMenuOpen ? 'Close menu' : 'Open menu'}
        >
          {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isMobileMenuOpen && (
        <div className="md:hidden bg-[#0B0F19] border-b border-[#1F2937] px-6 py-6 shadow-2xl">
          <nav className="flex flex-col gap-4" aria-label="Mobile Navigation">
            {SITE_CONFIG.nav.map(item => (
              <Link
                key={item.href}
                href={item.href}
                className="text-base font-medium text-[#F8FAFC] hover:text-[#06B6D4] py-2 border-b border-[#1F2937]/50"
              >
                {item.label}
              </Link>
            ))}
            <div className="pt-3">
              <Link
                href="/start-a-project"
                className="btn-primary w-full justify-center py-3"
              >
                <span>Start a Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
