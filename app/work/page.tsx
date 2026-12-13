import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, ShieldCheck } from 'lucide-react';
import ProjectCard from '@/components/ProjectCard';
import { getPortfolioProjects } from '@/actions/portfolio';

export const metadata: Metadata = {
  title: 'Technical Demos & Concept Projects',
  description:
    'Explore studio architecture builds and concept projects from Kelvyra. Transparent technical solutions, architectural breakdowns, and concrete deliverables.',
  openGraph: {
    title: 'Technical Demos & Concept Projects — Kelvyra',
    description:
      'Explore studio architecture builds and concept projects from Kelvyra across web engineering and lead systems.',
    type: 'website',
  },
};

export default async function WorkPage() {
  const projects = await getPortfolioProjects();

  return (
    <div className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container">
        {/* Header */}
        <div className="max-w-3xl mx-auto text-center mb-12">
          <span className="text-xs font-mono font-semibold uppercase tracking-wider text-[#06B6D4] bg-[#06B6D4]/10 px-3 py-1 rounded">
            Engineering Portfolio
          </span>
          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-4">
            Studio Concept Projects &amp; Architecture Demos
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            Technical builds engineered to demonstrate our system architecture, intake mechanics, and web development standards.
          </p>

          {/* Explicit Verification Notice */}
          <div className="mt-6 p-4 rounded-xl bg-[#111827] border border-[#1F2937] text-xs text-[#94A3B8] text-left max-w-2xl mx-auto">
            <div className="flex items-start gap-2.5">
              <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
              <div>
                <span className="font-semibold text-white block mb-0.5">Studio Transparency Notice</span>
                The projects showcased below are conceptual design builds and product architecture demos created by Kelvyra to illustrate our technical capabilities. They are not claimed as third-party endorsed client case studies or representative of external client metrics.
              </div>
            </div>
          </div>
        </div>

        {/* Projects Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-20">
          {projects.map(project => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>

        {/* Studio Build Process Note */}
        <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl p-8 max-w-3xl mx-auto text-center">
          <h3 className="text-xl font-bold text-white mb-2">Need a solution similar to one of these builds?</h3>
          <p className="text-sm text-[#94A3B8] mb-6">
            We adapt proven architectural patterns—from real-time lead qualification hubs to clinical booking platforms—tailored to your company's workflows.
          </p>
          <Link href="/start-a-project" className="btn-primary">
            <span>Request a Scoped Proposal</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
