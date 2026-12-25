import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  ShieldCheck,
  Sparkles,
} from 'lucide-react';
import type { VerifiedProject } from '@/lib/config/site';

interface PortfolioShowcaseProps {
  projects: VerifiedProject[];
}

export const PROJECT_MEDIA: Record<string, { src: string; alt: string; urlLabel: string }> = {
  'ai-lead-intelligence-dashboard': {
    src: '/assets/portfolio/ai-lead-dashboard.jpg',
    alt: 'AI Lead Intelligence Dashboard visual preview with layered cyan and emerald data nodes',
    urlLabel: 'kelvyra.in / lead-intelligence',
  },
  'kanan-dental': {
    src: '/assets/portfolio/kanan-dental-clinic.jpg',
    alt: 'Modern minimalist dental clinic interior visual for Kanan Dental Practice Platform',
    urlLabel: 'concept / kanan-dental',
  },
  'custom-business-website': {
    src: '/assets/portfolio/enterprise-b2b-office.jpg',
    alt: 'Modern enterprise engineering headquarters interior for Enterprise B2B Business Website',
    urlLabel: 'concept / enterprise-b2b',
  },
  'portfolio-website': {
    src: '/assets/portfolio/creative-studio-desk.jpg',
    alt: 'Minimalist software engineer workspace with matte-black laptop for Creative Studio Portfolio Platform',
    urlLabel: 'concept / studio-portfolio',
  },
};

export default function PortfolioShowcase({ projects }: PortfolioShowcaseProps) {
  return (
    <div className="space-y-8">
      {projects.map((project, idx) => {
        const isReversed = idx % 2 === 1;
        const media = PROJECT_MEDIA[project.slug] || PROJECT_MEDIA['custom-business-website'];
        return (
          <article
            key={project.id}
            id={project.slug}
            className="card-studio p-0 overflow-hidden grid grid-cols-1 lg:grid-cols-12"
          >
            {/* Visual Browser Frame with High-Res Image */}
            <div
              className={`lg:col-span-5 bg-[#05080F] border-b lg:border-b-0 ${
                isReversed ? 'lg:order-2 lg:border-l' : 'lg:border-r'
              } border-white/[0.07] p-5 sm:p-6 flex items-center`}
            >
              <div className="w-full rounded-2xl overflow-hidden border border-white/[0.1] bg-[#070B14] shadow-2xl group">
                <div className="px-3.5 py-2.5 bg-[#0B1120] border-b border-white/[0.07] flex items-center justify-between text-[10px] font-mono">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-rose-400/70" />
                    <span className="w-2 h-2 rounded-full bg-amber-400/70" />
                    <span className="w-2 h-2 rounded-full bg-emerald-400/70" />
                  </div>
                  <span className="text-[#64748B] truncate max-w-[180px]">{media.urlLabel}</span>
                  <span className="text-[#22D3EE]">Preview</span>
                </div>
                <div className="relative w-full aspect-[16/9] overflow-hidden">
                  <Image
                    src={media.src}
                    alt={media.alt}
                    fill
                    sizes="(max-width: 1024px) 100vw, 42vw"
                    className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#070B14]/60 via-transparent to-transparent pointer-events-none" />
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className={`lg:col-span-7 p-6 sm:p-8 flex flex-col justify-between ${isReversed ? 'lg:order-1' : ''}`}>
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
                  <span className="inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#22D3EE]">
                    <Layers className="w-3.5 h-3.5" />
                    {project.category}
                  </span>
                  <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider px-2.5 py-1 rounded-full bg-white/[0.05] border border-white/[0.1] text-[#CBD5E1]">
                    <ShieldCheck className="w-3 h-3 text-[#10B981]" />
                    {project.projectType || 'Concept / Internal Demo'}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-[1.65rem] font-bold text-white tracking-tight mb-2.5">
                  <Link href={`/work/${project.slug}`} className="hover:text-[#22D3EE] transition-colors">
                    {project.title}
                  </Link>
                </h3>
                <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">{project.summary}</p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-xs">
                  <div className="rounded-xl bg-[#070B14] border border-white/[0.06] p-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] block mb-1">
                      Business Problem
                    </span>
                    <p className="text-[#CBD5E1] leading-relaxed">{project.challenge}</p>
                  </div>
                  <div className="rounded-xl bg-[#070B14] border border-[#06B6D4]/20 p-3.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE] block mb-1">
                      Engineering Solution
                    </span>
                    <p className="text-[#E2E8F0] leading-relaxed">{project.solution}</p>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mb-5">
                  {project.deliverables.map((item) => (
                    <div key={item} className="flex items-start gap-2 text-xs text-[#94A3B8]">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-white/[0.07] space-y-4">
                <div className="flex flex-wrap gap-1.5">
                  {project.technologies.map((tech) => (
                    <span
                      key={tech}
                      className="text-[10.5px] font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.08] text-[#CBD5E1]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3">
                  <Link
                    href={`/work/${project.slug}`}
                    className="btn-primary text-xs py-2.5 px-4"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>View Case Study</span>
                    <ArrowRight className="w-3.5 h-3.5" />
                  </Link>
                  <Link
                    href={`/start-a-project?similar=${project.slug}`}
                    className="btn-secondary text-xs py-2.5 px-4"
                  >
                    <span>Request a Similar Project</span>
                    <ArrowUpRight className="w-3.5 h-3.5" />
                  </Link>
                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-medium text-[#94A3B8] hover:text-white inline-flex items-center gap-1"
                    >
                      <ExternalLink className="w-3.5 h-3.5" />
                      <span>Live Demo</span>
                    </a>
                  )}
                </div>
              </div>
            </div>
          </article>
        );
      })}
    </div>
  );
}
