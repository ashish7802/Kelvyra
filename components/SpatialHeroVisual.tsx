'use client';

import React, { useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowUpRight,
  CheckCircle2,
  Code2,
  Database,
  Globe,
  PhoneCall,
  ShieldCheck,
} from 'lucide-react';

export default function SpatialHeroVisual() {
  const stageRef = useRef<HTMLDivElement>(null);
  const [tilt, setTilt] = useState({ rx: 11, ry: -14 });
  const [hovered, setHovered] = useState(false);

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    // Disable continuous tilt on touch devices for smooth scrolling & clean layout
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const el = stageRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;

    setTilt({
      rx: 10 - py * 18,
      ry: -12 + px * 22,
    });
  };

  const handleMouseLeave = () => {
    setHovered(false);
    setTilt({ rx: 11, ry: -14 });
  };

  return (
    <div
      ref={stageRef}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={handleMouseLeave}
      className="relative w-full min-h-[380px] sm:min-h-[450px] lg:min-h-[470px] flex items-center justify-center select-none overflow-visible px-1 sm:px-0"
      style={{ perspective: '1300px' }}
    >
      {/* Back ambient volumetric glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full blur-[90px] opacity-45"
        style={{
          background:
            'radial-gradient(circle at 35% 30%, rgba(6,182,212,0.45), transparent 55%), radial-gradient(circle at 70% 75%, rgba(16,185,129,0.35), transparent 55%)',
        }}
      />

      {/* Interactive 3D Isometric Stack */}
      <div
        className="relative w-full max-w-[430px] [transform-style:preserve-3d]"
        style={{
          transform: `rotateX(${tilt.rx.toFixed(2)}deg) rotateY(${tilt.ry.toFixed(2)}deg)`,
          transition: hovered
            ? 'transform 130ms cubic-bezier(0.22, 1, 0.36, 1)'
            : 'transform 650ms cubic-bezier(0.16, 1, 0.3, 1)',
        }}
      >
        {/* BACK DEPTH WIREFRAME PLATE */}
        <div
          aria-hidden="true"
          className="absolute inset-x-4 top-5 bottom-5 rounded-3xl border border-white/[0.08] bg-[#060A13]/70 subtle-grid pointer-events-none"
          style={{ transform: 'translateZ(-52px)' }}
        />

        {/* LAYER 1: WEB ENGINEERING (FRONT TOP) */}
        <Link
          href="/web-development"
          className="block group rounded-2xl border border-[#06B6D4]/35 bg-gradient-to-br from-[#0F1B33]/95 via-[#0B1426]/95 to-[#081020]/98 p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.14),0_28px_60px_-20px_rgba(6,182,212,0.28)] hover:border-[#22D3EE]/70 transition-colors"
          style={{
            transform: hovered ? 'translateZ(56px) translateY(-8px)' : 'translateZ(38px)',
            transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#22D3EE]">
              <Code2 className="w-3.5 h-3.5" />
              Layer 01 &middot; Web Engineering
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#22D3EE] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>

          {/* Mini 3D Browser Skeleton */}
          <div className="rounded-xl bg-[#060B15]/90 border border-white/[0.08] p-3.5 mb-4">
            <div className="flex items-center justify-between mb-3 pb-2 border-b border-white/[0.06]">
              <div className="flex items-center gap-1.5">
                <span className="w-2 h-2 rounded-full bg-[#22D3EE]/70" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
                <span className="w-2 h-2 rounded-full bg-white/20" />
              </div>
              <span className="text-[10px] font-mono text-[#64748B] flex items-center gap-1">
                <Globe className="w-2.5 h-2.5 text-[#22D3EE]" />
                kelvyra.in
              </span>
            </div>
            <div className="grid grid-cols-3 gap-2">
              <div className="col-span-2 h-11 rounded-lg bg-gradient-to-br from-[#06B6D4]/20 to-[#0284C7]/10 border border-[#06B6D4]/25 flex flex-col justify-center px-3">
                <span className="text-[10px] font-mono text-[#67E8F9] font-semibold">
                  Next.js &middot; Static Edge
                </span>
                <span className="text-[9px] text-[#94A3B8]">
                  SEO + Conversion Architecture
                </span>
              </div>
              <div className="h-11 rounded-lg bg-white/[0.04] border border-white/[0.07] flex items-center justify-center">
                <span className="text-[10px] font-mono text-[#34D399] font-bold">
                  100% TS
                </span>
              </div>
            </div>
          </div>

          <div className="flex flex-wrap gap-1.5">
            {['Websites', 'Web Apps', 'eCommerce', 'Core Web Vitals'].map((item) => (
              <span
                key={item}
                className="text-[10px] font-mono px-2 py-0.5 rounded bg-[#06B6D4]/10 border border-[#06B6D4]/20 text-[#CBD5E1]"
              >
                {item}
              </span>
            ))}
          </div>
        </Link>

        {/* SIGNAL CONNECTOR BEAMS */}
        <div
          aria-hidden="true"
          className="relative h-9 flex items-center justify-center gap-14 pointer-events-none"
          style={{ transform: 'translateZ(18px)' }}
        >
          <span className="w-[2px] h-full bg-gradient-to-b from-[#22D3EE]/70 via-[#38BDF8]/40 to-[#34D399]/70 animate-pulse" />
          <span className="px-2.5 py-0.5 rounded-full bg-[#070B14] border border-white/[0.12] text-[9px] font-mono uppercase tracking-[0.16em] text-[#94A3B8]">
            Verified Pipeline
          </span>
          <span className="w-[2px] h-full bg-gradient-to-b from-[#22D3EE]/70 via-[#38BDF8]/40 to-[#34D399]/70 animate-pulse" />
        </div>

        {/* LAYER 2: B2B LEAD & DATA (FRONT BOTTOM) */}
        <Link
          href="/lead-generation"
          className="block group rounded-2xl border border-[#10B981]/35 bg-gradient-to-br from-[#0C211E]/95 via-[#09181A]/95 to-[#071118]/98 p-5 sm:p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.12),0_28px_60px_-20px_rgba(16,185,129,0.26)] hover:border-[#34D399]/70 transition-colors"
          style={{
            transform: hovered ? 'translateZ(42px) translateY(8px)' : 'translateZ(26px)',
            transition: 'transform 400ms cubic-bezier(0.16, 1, 0.3, 1), border-color 200ms ease',
          }}
        >
          <div className="flex items-center justify-between mb-4">
            <span className="inline-flex items-center gap-2 text-[10px] font-mono font-semibold uppercase tracking-[0.14em] text-[#34D399]">
              <Database className="w-3.5 h-3.5" />
              Layer 02 &middot; B2B Lead &amp; Data
            </span>
            <ArrowUpRight className="w-4 h-4 text-[#34D399] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
          </div>

          <div className="grid grid-cols-2 gap-2 mb-4">
            <div className="flex items-center gap-2 rounded-lg bg-[#060B12]/85 border border-white/[0.07] px-3 py-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
              <span className="text-[11px] font-medium text-[#E2E8F0]">Work Emails</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-[#060B12]/85 border border-white/[0.07] px-3 py-2">
              <PhoneCall className="w-3.5 h-3.5 text-[#38BDF8] shrink-0" />
              <span className="text-[11px] font-medium text-[#E2E8F0]">Phone Numbers</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-[#060B12]/85 border border-white/[0.07] px-3 py-2">
              <ShieldCheck className="w-3.5 h-3.5 text-[#10B981] shrink-0" />
              <span className="text-[11px] font-medium text-[#E2E8F0]">SMTP + Deduped</span>
            </div>
            <div className="flex items-center gap-2 rounded-lg bg-[#060B12]/85 border border-white/[0.07] px-3 py-2">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#22D3EE] shrink-0" />
              <span className="text-[11px] font-medium text-[#E2E8F0]">CRM-Ready</span>
            </div>
          </div>

          <div className="flex items-center justify-between text-[10px] font-mono text-[#64748B]">
            <span>Founders &middot; CEOs &middot; VPs</span>
            <span className="text-[#34D399]">CSV / XLSX / Sheets</span>
          </div>
        </Link>

        {/* FLOATING 3D CORNER BADGE */}
        <div
          aria-hidden="true"
          className="hidden xl:flex absolute -right-5 top-1/2 -translate-y-1/2 items-center gap-2 px-3 py-1.5 rounded-full bg-[#070B14]/95 border border-[#06B6D4]/35 shadow-xl text-[10px] font-mono text-[#CBD5E1] pointer-events-none"
          style={{
            transform: hovered
              ? 'translateZ(84px) translateY(-50%)'
              : 'translateZ(68px) translateY(-50%)',
            transition: 'transform 450ms cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          <span className="w-1.5 h-1.5 rounded-full bg-[#22D3EE] animate-pulse" />
          <span>Interactive 3D</span>
        </div>
      </div>
    </div>
  );
}
