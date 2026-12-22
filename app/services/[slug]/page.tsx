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
  benefits: string[];
  technologies: string[];
  pillar: 'web-development' | 'lead-generation';
}

async function getServiceBySlug(slug: string): Promise<ResolvedService | null> {
  const configMatch = SITE_CONFIG.services.find(s => s.slug === slug);
  if (configMatch) {
    return {
      slug: configMatch.slug,
      title: configMatch.title,
      tagline:
        configMatch.pillar === 'lead-generation'
          ? 'B2B Lead Generation & Data Research'
          : 'Web Engineering & Conversion Systems',
      description: configMatch.description,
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
    <section className="pt-32 pb-24 min-h-screen bg-[#0B0F19]">
      <div className="site-container max-w-4xl">
        <div className="mb-12">
          <Link
            href={isLeadGen ? '/lead-generation' : '/services'}
            className="text-[#06B6D4] hover:underline text-sm font-mono inline-flex items-center gap-1.5 mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>{isLeadGen ? 'Back to B2B Lead Generation' : 'Back to all services'}</span>
          </Link>

          <span
            className={`block w-fit text-xs font-mono font-semibold uppercase tracking-wider px-3 py-1 rounded ${
              isLeadGen
                ? 'text-[#10B981] bg-[#10B981]/10'
                : 'text-[#06B6D4] bg-[#06B6D4]/10'
            }`}
          >
            {service.tagline}
          </span>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-white tracking-tight mt-4 mb-5">
            {service.title}
          </h1>

          <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-[#1F2937] py-12 mb-12">
          <div className="md:col-span-2">
            <h2 className="text-xl font-bold text-white mb-4">Core Deliverables &amp; Standards</h2>
            <ul className="space-y-3">
              {service.benefits.map((benefit, idx) => (
                <li key={idx} className="flex items-start text-[#CBD5E1] gap-3 text-sm">
                  <CheckCircle2 className="text-[#10B981] w-5 h-5 shrink-0 mt-0.5" />
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="text-xl font-bold text-white mb-4">Stack &amp; Methods</h2>
            <div className="flex flex-wrap gap-2">
              {service.technologies.map((tech, idx) => (
                <span
                  key={idx}
                  className="text-xs font-mono px-2.5 py-1 rounded bg-[#111827] border border-[#1F2937] text-[#94A3B8]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Dynamic CTA */}
        <div className="bg-[#0D1322] border border-[#1E293B] py-12 px-8 text-center rounded-2xl">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            Ready to scope this service?
          </h2>
          <p className="text-[#94A3B8] text-sm max-w-lg mx-auto mb-6">
            All engagements are custom and project-based. Share your requirements via our contact form or email and we will respond within 24 business hours.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
              className="btn-primary"
            >
              <span>Inquire via Contact Form</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a href={`mailto:${SITE_CONFIG.contact.email}`} className="btn-secondary">
              <Mail className="w-4 h-4" />
              <span>Email {SITE_CONFIG.contact.email}</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
