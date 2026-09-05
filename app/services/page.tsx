export const dynamic = 'force-dynamic';

import React from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';

const fallbackServices = [
  {
    id: 's1',
    slug: 'custom-web-development',
    title: 'Custom Web Development',
    tagline: 'High-conversion web platforms.',
    description: 'We build sub-second loading web applications designed to maximize conversion rates and user engagement metrics.',
    benefits: ['Sub-second Largest Contentful Paint (LCP)', 'Fully customized flows without template overhead', 'Optimized SEO frameworks with structured metadata'],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    icon: 'layers'
  },
  {
    id: 's2',
    slug: 'webgl-3d-experiences',
    title: 'WebGL & 3D Web Experiences',
    tagline: 'Immersive rendering to drive user engagement.',
    description: 'Interactive 3D showcases that keep visitors on your page longer, increasing brand memorability and customer conversion rates.',
    benefits: ['Up to 400% uplift in average session duration', 'Smooth execution on mobile and desktop devices', 'Bespoke procedural visualizers'],
    technologies: ['Three.js', 'React Three Fiber', 'GLSL', 'WebGL'],
    icon: 'box'
  },
  {
    id: 's3',
    slug: 'backend-architecture',
    title: 'Backend Architecture',
    tagline: 'High-availability data pipelines.',
    description: 'Secure and scalable system architectures built to handle high user concurrency without performance degradation.',
    benefits: ['Guaranteed 99.99% system uptime benchmarks', 'Fast query executions under 50ms', 'Zero-leak session security models'],
    technologies: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis'],
    icon: 'database'
  },
  {
    id: 's4',
    slug: 'infrastructure-devops',
    title: 'Infrastructure & Cloud Systems',
    tagline: 'Automated deployments and speed optimization.',
    description: 'Deploying custom infrastructures globally to deliver sub-second loading states in any geographic location.',
    benefits: ['Global CDN edge routing pipelines', 'Lighthouse score targets of 100/100', 'Automated regression testing runs'],
    technologies: ['AWS', 'Terraform', 'Docker', 'Vercel', 'Edge Runtime'],
    icon: 'server'
  }
];

export default async function ServicesPage() {
  let services = fallbackServices;
  
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: true });
      if (data && data.length > 0) services = data;
    }
  } catch (error) {
    console.warn('Supabase services fetch failed, using fallback:', error);
  }

  return (
    <section className="pt-32 pb-16 min-h-screen">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <span className="section-tag">CAPABILITIES CMS</span>
          <h1 className="text-4xl font-bold font-display gradient-text mb-4">Our Service Verticals.</h1>
          <p className="text-gray-400">Discover our precise engineering disciplines built to handle high-throughput client traffic and premium UI animations.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service) => (
            <div key={service.id} className="service-card p-8 flex flex-col justify-between">
              <div className="service-body mb-6">
                <h2 className="text-2xl font-bold font-display text-white mb-2">{service.title}</h2>
                <p className="text-sm text-[#10b981] font-mono mb-4">{service.tagline}</p>
                <p className="text-gray-400 text-sm mb-6">{service.description}</p>
                
                <h4 className="text-xs font-mono text-gray-500 uppercase tracking-wider mb-2">Key Advantages</h4>
                <ul className="space-y-2 mb-6">
                  {service.benefits.map((benefit, idx) => (
                    <li key={idx} className="flex items-center text-sm text-gray-300 gap-2">
                      <svg className="text-[#10b981] w-4 h-4 shrink-0" fill="none" stroke="currentColor" strokeWidth="3" viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12"></polyline></svg>
                      {benefit}
                    </li>
                  ))}
                </ul>
              </div>
              
              <div className="flex flex-wrap gap-2 mb-6">
                {service.technologies.map((tech, idx) => (
                  <span key={idx} className="tech-tag text-xs">{tech}</span>
                ))}
              </div>

              <Link href={`/services/${service.slug}`} className="service-cta text-sm font-semibold flex items-center gap-2 mt-auto">
                Explore Vertical Specifications
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
              </Link>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
