import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2, Layers } from 'lucide-react';
import { VerifiedProject } from '@/lib/config/site';

interface ProjectCardProps {
  project: VerifiedProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article
      id={project.slug}
      className="card-studio p-0 overflow-hidden flex flex-col justify-between group hover:border-[#06B6D4]/40"
    >
      {/* Top Blueprint Header Strip */}
      <div className="relative bg-[#070B14] border-b border-white/[0.07] px-7 py-5 overflow-hidden">
        <div className="absolute inset-0 subtle-grid opacity-70 pointer-events-none" />
        <div className="relative z-10 flex flex-wrap items-center justify-between gap-3">
          <span className="inline-flex items-center gap-2 text-[11px] font-mono font-semibold uppercase tracking-wider text-[#22D3EE]">
            <Layers className="w-3.5 h-3.5" />
            {project.category}
          </span>
          <span className="text-[10px] font-mono font-semibold uppercase tracking-wider text-[#CBD5E1] bg-white/[0.05] px-2.5 py-1 rounded-full border border-white/[0.1]">
            {project.projectType || 'Reference Architecture'}
          </span>
        </div>
        <h3 className="relative z-10 text-xl sm:text-2xl font-bold text-white mt-3 tracking-tight group-hover:text-[#F8FAFC]">
          {project.title}
        </h3>
      </div>

      {/* Body */}
      <div className="p-7 flex-1 flex flex-col justify-between">
        <div>
          <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">{project.summary}</p>

          {/* Challenge & Solution Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 mb-6 text-xs">
            <div className="bg-[#070B14]/75 p-4 rounded-xl border border-white/[0.06]">
              <span className="font-mono font-semibold text-[#CBD5E1] block mb-1.5 uppercase tracking-wider text-[10px]">
                Problem Statement
              </span>
              <p className="text-[#94A3B8] leading-relaxed">{project.challenge}</p>
            </div>
            <div className="bg-[#070B14]/75 p-4 rounded-xl border border-[#06B6D4]/20">
              <span className="font-mono font-semibold text-[#22D3EE] block mb-1.5 uppercase tracking-wider text-[10px]">
                Engineered Architecture
              </span>
              <p className="text-[#CBD5E1]/90 leading-relaxed">{project.solution}</p>
            </div>
          </div>

          {/* Deliverables */}
          <div className="space-y-2 mb-6">
            <span className="text-[11px] font-mono font-semibold text-[#CBD5E1] uppercase tracking-wider block mb-2">
              Verified Deliverables
            </span>
            {project.deliverables.map((item, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-xs text-[#94A3B8] leading-relaxed">
                <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Footer: Tech Stack & Action */}
        <div className="pt-5 border-t border-white/[0.07]">
          <div className="flex flex-wrap gap-1.5 mb-5">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-[11px] font-mono bg-white/[0.04] text-[#CBD5E1] px-2.5 py-1 rounded-md border border-white/[0.08]"
              >
                {tech}
              </span>
            ))}
          </div>

          <div className="flex items-center justify-between gap-4">
            <Link
              href={`/start-a-project?similar=${project.slug}`}
              className="text-xs font-semibold text-[#22D3EE] hover:text-[#67E8F9] inline-flex items-center gap-1.5 group/cta"
            >
              <span>Scope a similar build</span>
              <ArrowUpRight className="w-3.5 h-3.5 group-hover/cta:translate-x-0.5 group-hover/cta:-translate-y-0.5 transition-transform" />
            </Link>
            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-xs font-medium text-[#94A3B8] hover:text-white transition-colors"
              >
                Live Deployment &rarr;
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}
