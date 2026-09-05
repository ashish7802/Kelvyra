'use client';

import React, { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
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
        {/* Brand Logo */}
        <Link
          href="/"
          className="flex items-center gap-2.5 group focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4] rounded-lg p-1"
          aria-label="Kelvyra Home"
        >
          <div className="w-8 h-8 relative rounded-md overflow-hidden bg-[#111827] border border-[#1F2937] flex items-center justify-center group-hover:border-[#06B6D4]/50 transition-colors">
            <Image
              src="/logo.png"
              alt="Kelvyra Logo"
              width={28}
              height={28}
              className="object-contain"
              priority
            />
          </div>
          <span className="font-extrabold tracking-tight text-lg text-[#F8FAFC] group-hover:text-white transition-colors">
            KELVYRA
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
