export const dynamic = 'force-dynamic';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { Metadata } from 'next';
import InquiryButton from '@/components/InquiryButton';

interface ServicePageProps {
  params: Promise<{ slug: string }>;
}

const fallbackServices = [
  {
    slug: 'custom-web-development',
    title: 'Custom Web Development',
    tagline: 'High-conversion web platforms.',
    description: 'We build sub-second loading web applications designed to maximize conversion rates and user engagement metrics.',
    benefits: ['Sub-second Largest Contentful Paint (LCP)', 'Fully customized flows without template overhead', 'Optimized SEO frameworks with structured metadata'],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS']
  },
  {
    slug: 'webgl-3d-experiences',
    title: 'WebGL & 3D Web Experiences',
    tagline: 'Immersive rendering to drive user engagement.',
    description: 'Interactive 3D showcases that keep visitors on your page longer, increasing brand memorability and customer conversion rates.',
    benefits: ['Up to 400% uplift in average session duration', 'Smooth execution on mobile and desktop devices', 'Bespoke procedural visualizers'],
    technologies: ['Three.js', 'React Three Fiber', 'GLSL', 'WebGL']
  },
  {
    slug: 'backend-architecture',
    title: 'Backend Architecture',
    tagline: 'High-availability data pipelines.',
    description: 'Secure and scalable system architectures built to handle high user concurrency without performance degradation.',
    benefits: ['Guaranteed 99.99% system uptime benchmarks', 'Fast query executions under 50ms', 'Zero-leak session security models'],
    technologies: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis']
  },
  {
    slug: 'infrastructure-devops',
    title: 'Infrastructure & Cloud Systems',
    tagline: 'Automated deployments and speed optimization.',
    description: 'Deploying custom infrastructures globally to deliver sub-second loading states in any geographic location.',
    benefits: ['Global CDN edge routing pipelines', 'Lighthouse score targets of 100/100', 'Automated regression testing runs'],
    technologies: ['AWS', 'Terraform', 'Docker', 'Vercel', 'Edge Runtime']
  }
];

async function getServiceBySlug(slug: string) {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from('services')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();
      
      if (data) return data;
    }
  } catch (error) {
    console.warn(`Supabase service fetch for "${slug}" failed. Falling back to local data:`, error);
  }

  return fallbackServices.find(s => s.slug === slug) || null;
}

export async function generateMetadata({ params }: ServicePageProps): Promise<Metadata> {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);
  if (!service) return { title: 'Service Not Found' };
  
  return {
    title: `${service.title} — Kelvyra`,
    description: service.description,
    openGraph: {
      title: `${service.title} — Kelvyra`,
      description: service.description,
      type: 'article',
    }
  };
}

export default async function ServiceDetailsPage({ params }: ServicePageProps) {
  const { slug } = await params;
  const service = await getServiceBySlug(slug);

  if (!service) {
    notFound();
  }

  return (
    <section className="pt-32 pb-20 min-h-screen">
      <div className="container max-w-4xl">
        <div className="mb-12">
          <Link href="/services" className="text-[#10b981] hover:underline text-sm font-mono flex items-center gap-1 mb-6">
            ← Back to all services
          </Link>
          <span className="section-tag">{service.tagline}</span>
          <h1 className="text-4xl md:text-5xl font-bold font-display gradient-text mt-3 mb-6">
            {service.title}
          </h1>
          <p className="text-lg text-gray-300 leading-relaxed">
            {service.description}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 border-y border-white/5 py-12 mb-12">
          <div className="md:col-span-2">
            <h3 className="text-xl font-bold font-display text-white mb-4">Core Specifications & Advantages</h3>
            <ul className="space-y-3">
              {(service.benefits as string[]).map((benefit: string, idx: number) => (
                <li key={idx} className="flex items-start text-gray-300 gap-3 text-sm">
                  <svg className="text-[#10b981] w-5 h-5 shrink-0 mt-0.5" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  <span>{benefit}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-xl font-bold font-display text-white mb-4">Technologies</h3>
            <div className="flex flex-wrap gap-2">
              {(service.technologies as string[]).map((tech: string, idx: number) => (
                <span key={idx} className="tech-tag text-xs">{tech}</span>
              ))}
            </div>
          </div>
        </div>

        {/* Localized FAQ Block */}
        <div className="bg-[#0b0b0b] border border-white/5 rounded-2xl p-8 mb-12">
          <h3 className="text-2xl font-bold font-display text-white mb-6">Vertical FAQ</h3>
          <div className="space-y-4">
            <div className="border-b border-white/5 pb-4">
              <h4 className="font-semibold text-white mb-2">How is this service configured?</h4>
              <p className="text-sm text-gray-400">Our engineering cycles are fully structured, starting with deep blueprint reviews before writing a single line of production code.</p>
            </div>
            <div>
              <h4 className="font-semibold text-white mb-2">Can we migrate existing setups?</h4>
              <p className="text-sm text-gray-400">Yes. We specialize in converting legacy setups (e.g. static pages, unoptimized databases, high-latency servers) into premium edge infrastructures.</p>
            </div>
          </div>
        </div>

        {/* Dynamic CTA */}
        <div className="final-cta-wrap py-12 px-8 text-center rounded-2xl">
          <h2 className="text-3xl font-bold font-display text-white mb-4">Ready to configure this capability?</h2>
          <p className="text-gray-400 text-sm max-w-lg mx-auto mb-6">Transmit your project details securely. Our architect team will review your inputs and contact you within 24 hours.</p>
          <InquiryButton className="btn btn-accent">
            Book Technical Call
          </InquiryButton>
        </div>
      </div>
    </section>
  );
}
