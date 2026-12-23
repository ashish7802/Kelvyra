export const dynamic = 'force-dynamic';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';
import { ArrowLeft, ArrowRight, CheckCircle2, Mail } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import { SITE_CONFIG } from '@/lib/config/site';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

interface ResolvedService {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  problem?: string;
  solution?: string;
  targetAudience?: string;
  benefits: string[];
  technologies: string[];
  pillar: 'web-development' | 'lead-generation';
}

async function getServiceBySlug(slug: string): Promise<ResolvedService | null> {
  const configMatch = SITE_CONFIG.services.find((s) => s.slug === slug);
  if (configMatch) {
    return {
      slug: configMatch.slug,
      title: configMatch.title,
      tagline:
        configMatch.pillar === 'lead-generation'
          ? 'B2B Lead Generation & Data Research'
          : 'Web Engineering & Conversion Systems',
      description: configMatch.description,
      problem: configMatch.problem,
      solution: configMatch.solution,
      targetAudience: configMatch.targetAudience,
      benefits: configMatch.deliverables,
      technologies: configMatch.technologies,
      pillar: configMatch.pillar,
    };
  }

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from('services')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (data) {
        return {
          slug: data.slug,
          title: data.title,
          tagline: data.tagline || 'Kelvyra Service',
          description: data.description,
          benefits: (data.benefits as string[]) || [],
          technologies: (data.technologies as string[]) || [],
          pillar: 'web-development',
        };
      }
    }
  } catch (error) {
    console.warn(`Supabase service fetch for "${slug}" failed:`, error);
  }

  return null;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };

  return {
    title: service.title,
    description: service.description,
    alternates: {
      canonical: `/services/${service.slug}`,
    },
    openGraph: {
      title: `${service.title} | Kelvyra`,
      description: service.description,
      url: `/services/${service.slug}`,
      siteName: 'Kelvyra',
      type: 'article',
      images: [{ url: '/logo.png', width: 512, height: 512, alt: service.title }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${service.title} | Kelvyra`,
      description: service.description,
      images: ['/logo.png'],
    },
  };
}

export default async function ServiceDetailsPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  const isLeadGen = service.pillar === 'lead-generation';
  const contactServiceParam = isLeadGen ? 'B2B Lead Generation' : 'Web Development';

  return (
    <div className="min-h-screen bg-[#070B14]">
      {/* Hero */}
      <section className="agency-hero pt-32 pb-16 md:pt-40 md:pb-20">
        <div className="site-container relative z-10 max-w-5xl">
          <Link
            href={isLeadGen ? '/lead-generation' : '/services'}
            className={`inline-flex items-center gap-1.5 text-xs font-mono mb-6 transition-colors ${
              isLeadGen
                ? 'text-[#34D399] hover:text-[#6EE7B7]'
                : 'text-[#22D3EE] hover:text-[#67E8F9]'
            }`}
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>{isLeadGen ? 'Back to B2B Lead Generation' : 'Back to all services'}</span>
          </Link>

          <div className="block mb-5">
            <span
              className={`agency-eyebrow ${isLeadGen ? 'agency-eyebrow-emerald' : ''}`}
            >
              {service.tagline}
            </span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] mb-5 max-w-3xl">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed max-w-2xl">
            {service.description}
          </p>
        </div>
      </section>

      {/* Details Body */}
      <section className="py-16 md:py-20">
        <div className="site-container max-w-5xl">
          {(service.problem || service.solution) && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {service.problem && (
                <div className="card-studio">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#64748B] block mb-2.5">
                    The Problem
                  </span>
                  <p className="text-sm text-[#CBD5E1] leading-relaxed">{service.problem}</p>
                </div>
              )}
              {service.solution && (
                <div className="card-studio border-[#06B6D4]/25">
                  <span
                    className={`text-[11px] font-mono uppercase tracking-widest block mb-2.5 ${
                      isLeadGen ? 'text-[#34D399]' : 'text-[#22D3EE]'
                    }`}
                  >
                    Our Approach
                  </span>
                  <p className="text-sm text-[#E2E8F0] leading-relaxed">{service.solution}</p>
                </div>
              )}
            </div>
          )}

          <div className="grid grid-cols-1 md:grid-cols-12 gap-6 mb-14">
            <div className="md:col-span-7 card-studio">
              <h2 className="text-lg font-bold text-white mb-5">
                Core Deliverables &amp; Standards
              </h2>
              <ul className="space-y-3.5">
                {service.benefits.map((benefit, idx) => (
                  <li key={idx} className="flex items-start text-[#CBD5E1] gap-3 text-sm leading-relaxed">
                    <CheckCircle2
                      className={`w-4 h-4 shrink-0 mt-1 ${
                        isLeadGen ? 'text-[#10B981]' : 'text-[#06B6D4]'
                      }`}
                    />
                    <span>{benefit}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="md:col-span-5 flex flex-col gap-6">
              <div className="card-studio">
                <h2 className="text-sm font-mono uppercase tracking-widest text-[#94A3B8] mb-4">
                  Stack &amp; Methods
                </h2>
                <div className="flex flex-wrap gap-2">
                  {service.technologies.map((tech, idx) => (
                    <span
                      key={idx}
                      className="text-xs font-mono px-2.5 py-1 rounded-md bg-white/[0.04] border border-white/[0.09] text-[#E2E8F0]"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              {service.targetAudience && (
                <div className="card-studio">
                  <span className="text-[11px] font-mono uppercase tracking-widest text-[#64748B] block mb-2">
                    Ideal Fit
                  </span>
                  <p className="text-sm text-[#E2E8F0] leading-relaxed">
                    {service.targetAudience}
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* CTA */}
          <div className="agency-cta-panel p-8 sm:p-14 text-center">
            <h2 className="text-2xl sm:text-4xl font-extrabold text-white mb-3 tracking-tight">
              Ready to scope this service?
            </h2>
            <p className="text-[#94A3B8] text-sm sm:text-base max-w-lg mx-auto mb-8">
              All engagements are custom and project-based. Share your requirements and receive a direct response within 24 business hours.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link
                href={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
                className="btn-primary w-full sm:w-auto"
              >
                <span>Inquire via Contact Form</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
              <a
                href={`mailto:${SITE_CONFIG.contact.email}`}
                className="btn-secondary w-full sm:w-auto"
              >
                <Mail className="w-4 h-4" />
                <span>{SITE_CONFIG.contact.email}</span>
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
