import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import Image from 'next/image';
import { notFound } from 'next/navigation';
import { ArrowLeft, ArrowRight, CheckCircle2, Layers, ShieldCheck } from 'lucide-react';
import { getPortfolioProjects } from '@/actions/portfolio';
import { PROJECT_MEDIA } from '@/components/PortfolioShowcase';

interface CaseStudyPageProps {
  params: Promise<{ slug: string }>;
}

const TAKEAWAYS: Record<string, string> = {
  'ai-lead-intelligence-dashboard':
    'Inbound websites deliver significantly higher value when connected directly to deterministic scoring, clear pipeline states, and structured admin triage instead of raw inbox emails.',
  'kanan-dental':
    'Service businesses and clinics win more mobile inquiries when treatment clarity, contrast, and validated appointment forms are prioritized over heavy animations.',
  'custom-business-website':
    'B2B decision-makers evaluate credibility within seconds. Clean typographic hierarchy, transparent capability blocks, and direct contact pathways consistently outperform generic templates.',
  'portfolio-website':
    'Lightweight CSS-driven responsive grids keep complex technical showcases fast and free of layout shifts across every viewport size.',
};

export async function generateMetadata({ params }: CaseStudyPageProps): Promise<Metadata> {
  const { slug } = await params;
  const projects = await getPortfolioProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) return { title: 'Case Study Not Found' };

  return {
    title: `${project.title} — Case Study`,
    description: project.summary,
    alternates: { canonical: `/work/${project.slug}` },
    openGraph: {
      title: `${project.title} | Kelvyra Case Study`,
      description: project.summary,
      url: `/work/${project.slug}`,
      siteName: 'Kelvyra',
      type: 'article',
      images: [{ url: '/logo.png', width: 512, height: 512, alt: project.title }],
    },
  };
}

export default async function CaseStudyDetailPage({ params }: CaseStudyPageProps) {
  const { slug } = await params;
  const projects = await getPortfolioProjects();
  const project = projects.find((p) => p.slug === slug);
  if (!project) notFound();

  const takeaway =
    TAKEAWAYS[project.slug] ||
    'Clean engineering, strict scope clarity, and maintainable architecture ensure web platforms stay fast and easy to extend as your business scales.';

  const media = PROJECT_MEDIA[project.slug] || PROJECT_MEDIA['custom-business-website'];

  return (
    <div className="min-h-screen bg-[#070B14]">
      <section className="agency-hero pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="site-container relative z-10 max-w-4xl">
          <Link
            href="/work"
            className="inline-flex items-center gap-1.5 text-xs font-mono text-[#22D3EE] hover:underline mb-6"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Selected Work</span>
          </Link>

          <div className="flex flex-wrap items-center gap-2.5 mb-5">
            <span className="agency-eyebrow">
              <Layers className="w-3.5 h-3.5" />
              {project.category}
            </span>
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase px-3 py-1.5 rounded-full bg-white/[0.05] border border-white/[0.1] text-[#CBD5E1]">
              <ShieldCheck className="w-3 h-3 text-[#10B981]" />
              {project.projectType || 'Concept / Internal Demo'}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] mb-5">
            {project.title}
          </h1>
          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed mb-8">
            {project.summary}
          </p>

          <div className="rounded-2xl overflow-hidden border border-white/[0.1] bg-[#0B1120] shadow-2xl">
            <div className="px-4 py-2.5 bg-[#05080F] border-b border-white/[0.07] flex items-center justify-between text-[11px] font-mono">
              <div className="flex items-center gap-1.5">
                <span className="w-2.5 h-2.5 rounded-full bg-rose-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-amber-400/70" />
                <span className="w-2.5 h-2.5 rounded-full bg-emerald-400/70" />
              </div>
              <span className="text-[#64748B]">{media.urlLabel}</span>
              <span className="text-[#34D399]">Visual Concept</span>
            </div>
            <div className="relative w-full aspect-[16/9]">
              <Image
                src={media.src}
                alt={media.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 896px"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="site-container max-w-4xl space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card-studio">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#64748B] block mb-2">
                01 &middot; What Was the Problem?
              </span>
              <p className="text-sm text-[#CBD5E1] leading-relaxed">{project.challenge}</p>
            </div>
            <div className="card-studio border-[#06B6D4]/25">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#22D3EE] block mb-2">
                02 &middot; What Was Built &amp; Engineered?
              </span>
              <p className="text-sm text-[#E2E8F0] leading-relaxed">{project.solution}</p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
            <div className="md:col-span-7 card-studio">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#34D399] block mb-4">
                03 &middot; Key Capabilities &amp; Deliverables
              </span>
              <ul className="space-y-3">
                {project.deliverables.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-sm text-[#CBD5E1]">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 card-studio">
              <span className="text-[11px] font-mono uppercase tracking-widest text-[#94A3B8] block mb-4">
                04 &middot; Technology Stack
              </span>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="text-xs font-mono px-3 py-1 rounded-md bg-white/[0.04] border border-white/[0.09] text-[#E2E8F0]"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </div>

          <div className="card-studio border-[#10B981]/25">
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#34D399] block mb-2">
              05 &middot; What Prospective Clients Can Learn
            </span>
            <p className="text-sm text-[#E2E8F0] leading-relaxed">{takeaway}</p>
          </div>

          <div className="agency-cta-panel p-8 sm:p-12 text-center mt-10">
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white mb-3 tracking-tight">
              Need a system like this for your business?
            </h2>
            <p className="text-sm text-[#94A3B8] max-w-lg mx-auto mb-7">
              Tell us your goals and workflows—we&apos;ll scope a tailored solution and respond within 24 business hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <Link
                href={`/start-a-project?similar=${project.slug}`}
                className="btn-primary w-full sm:w-auto"
              >
                <span>Request a Similar Project</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <Link href="/work" className="btn-secondary w-full sm:w-auto">
                <span>Browse All Showcases</span>
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
