import React from 'react';
import Link from 'next/link';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { VerifiedProject } from '@/lib/config/site';

interface ProjectCardProps {
  project: VerifiedProject;
}

export default function ProjectCard({ project }: ProjectCardProps) {
  return (
    <div
      id={project.slug}
      className="card-studio flex flex-col justify-between border-[#1F2937] hover:border-[#06B6D4]/40"
    >
      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-2.5 py-1 rounded">
            {project.category}
          </span>
          <span className="text-[11px] font-semibold text-[#CBD5E1] bg-[#1E293B] px-2.5 py-0.5 rounded border border-[#334155]">
            {project.projectType || 'Concept Project / Product Demo'}
          </span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2">{project.title}</h3>
        <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">{project.summary}</p>

        {/* Challenge & Solution Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5 text-xs">
          <div className="bg-[#0B0F19] p-3 rounded-lg border border-[#1F2937]">
            <span className="font-semibold text-[#CBD5E1] block mb-1 uppercase tracking-wider text-[10px]">
              Business Challenge
            </span>
            <p className="text-[#94A3B8] leading-relaxed">{project.challenge}</p>
          </div>
          <div className="bg-[#0B0F19] p-3 rounded-lg border border-[#1F2937]">
            <span className="font-semibold text-[#CBD5E1] block mb-1 uppercase tracking-wider text-[10px]">
              Engineered Solution
            </span>
            <p className="text-[#94A3B8] leading-relaxed">{project.solution}</p>
          </div>
        </div>

        {/* Deliverables */}
        <div className="space-y-1.5 mb-5">
          <span className="text-[11px] font-semibold text-[#CBD5E1] uppercase tracking-wider block mb-1.5">
            Key Deliverables
          </span>
          {project.deliverables.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Technologies & CTA */}
      <div className="pt-4 border-t border-[#1F2937]">
        <div className="flex flex-wrap gap-1.5 mb-4">
          {project.technologies.map(tech => (
            <span
              key={tech}
              className="text-[11px] font-mono bg-[#111827] text-[#94A3B8] px-2 py-0.5 rounded border border-[#1F2937]"
            >
              {tech}
            </span>
          ))}
        </div>

        <div className="flex items-center justify-between">
          <Link
            href={`/start-a-project?similar=${project.slug}`}
            className="text-xs font-semibold text-[#06B6D4] hover:text-[#0EA5E9] inline-flex items-center gap-1.5"
          >
            <span>Request a similar build</span>
            <ArrowUpRight className="w-3.5 h-3.5" />
          </Link>
          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="text-xs text-[#64748B] hover:text-white transition-colors"
            >
              Live Project &rarr;
            </a>
          )}
        </div>
      </div>
    </div>
  );
}
