export const dynamic = 'force-dynamic';

import React from 'react';
import Link from 'next/link';
import { createClient } from '@/lib/supabase/server';
import HeroVisual from '@/components/HeroVisual';
import StatsGrid from '@/components/StatsGrid';
import ProcessTimeline from '@/components/ProcessTimeline';
import FaqSection from '@/components/FaqSection';
import InquiryButton from '@/components/InquiryButton';

// Fallback values in case database is not seeded/configured yet
const fallbackServices = [
  {
    id: 's1',
    slug: 'custom-web-development',
    title: 'Custom Web Development',
    tagline: 'Modern interfaces for scale and speed.',
    description: 'We build enterprise-grade React, Next.js, and TypeScript web systems with Server Components architecture and fully typed safety endpoints.',
    benefits: ['Next.js App Router & ISR Optimization', 'End-to-End TypeScript Type Safety', 'Component-driven scalability'],
    technologies: ['React', 'Next.js', 'TypeScript', 'Tailwind CSS'],
    icon: 'layers'
  },
  {
    id: 's2',
    slug: 'webgl-3d-experiences',
    title: 'WebGL & 3D Web Experiences',
    tagline: 'GPU-accelerated interactive graphics.',
    description: 'Immersive interactive digital worlds using Three.js and custom GLSL fragment shaders compiled directly for the GPU.',
    benefits: ['Custom GPU Shader Materials', 'Three.js & React Three Fiber integration', '60FPS high-performance layouts'],
    technologies: ['Three.js', 'React Three Fiber', 'GLSL', 'WebAudio API'],
    icon: 'box'
  },
  {
    id: 's3',
    slug: 'backend-architecture',
    title: 'Backend Architecture',
    tagline: 'Robust APIs and data integrity.',
    description: 'Robust distributed architecture, message brokers, caching nodes, and highly optimized database modeling.',
    benefits: ['High-Throughput REST & gRPC APIs', 'Optimized SQL/NoSQL schema modeling', 'Secure JWT/OAuth protocols'],
    technologies: ['Python', 'Node.js', 'FastAPI', 'PostgreSQL', 'Redis'],
    icon: 'database'
  },
  {
    id: 's4',
    slug: 'infrastructure-devops',
    title: 'Infrastructure & Cloud Systems',
    tagline: 'Scalable CDN edge deployments.',
    description: 'Deployments on AWS and Vercel Edge networks using infrastructure as code (Terraform). Auto-scaling configurations, analytics pipelines, and secure secret vaults.',
    benefits: ['Continuous Deployment automation with GitHub Actions', 'Global CDN caching policies & security headers setup', 'Dynamic edge rendering analytics'],
    technologies: ['AWS', 'Terraform', 'Docker', 'Vercel', 'Edge Runtime'],
    icon: 'server'
  }
];



export default async function HomePage() {
  let services = fallbackServices;

  try {
    const supabase = await createClient();
    if (supabase) {
      // Fetch Services
      const { data: dbServices } = await supabase
        .from('services')
        .select('*')
        .order('created_at', { ascending: true });
      if (dbServices && dbServices.length > 0) services = dbServices;
    }
  } catch (error) {
    console.warn('Supabase initial fetch failed, using fallback static data:', error);
  }

  return (
    <>
      {/* Section 1: Hero */}
      <section id="hero" className="hero">
        <div className="container hero-grid">
          <div className="hero-content">
            <span className="section-tag">ENGINEERING STUDIO</span>
            <h1 className="hero-title gradient-text">Engineering High-Performance Web Systems That Drive Business Growth.</h1>
            <p className="hero-description">We replace slow, template-built pages with custom Next.js and WebGL architectures. Gain sub-second page loads, pristine user trust, and scale securely.</p>
            <div className="hero-actions">
              <InquiryButton className="btn btn-primary">
                Start Your Project
              </InquiryButton>
              <Link href="/#services" className="btn btn-secondary">
                Explore Services
              </Link>
            </div>
            
            <div className="hero-metrics">
              <div className="hero-metric-item">
                <span className="hero-metric-num">100<span>%</span></span>
                <span className="hero-metric-label">Lighthouse Score</span>
              </div>
              <div className="hero-metric-item">
                <span className="hero-metric-num">0.3<span>s</span></span>
                <span className="hero-metric-label">Avg FCP Load Time</span>
              </div>
              <div className="hero-metric-item">
                <span className="hero-metric-num">0.0</span>
                <span className="hero-metric-label">Cumulative Layout Shift</span>
              </div>
            </div>
          </div>

          <HeroVisual />
        </div>
      </section>

      {/* Section 2: Core Technology Stack */}
      <section className="trusted">
        <div className="container trusted-layout">
          <div>
            <h2 className="trusted-logos-title">Engineering with world-class production technology</h2>
            <div className="logos-grid" style={{ marginTop: '2.5rem' }}>
              <div className="logo-item" aria-label="GitHub">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">GITHUB</span>
              </div>
              <div className="logo-item" aria-label="Next.js">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">NEXT.JS</span>
              </div>
              <div className="logo-item" aria-label="React">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">REACT</span>
              </div>
              <div className="logo-item" aria-label="Supabase">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">SUPABASE</span>
              </div>
              <div className="logo-item" aria-label="Vercel">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">VERCEL</span>
              </div>
              <div className="logo-item" aria-label="PostgreSQL">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">POSTGRESQL</span>
              </div>
              <div className="logo-item" aria-label="TypeScript">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">TYPESCRIPT</span>
              </div>
              <div className="logo-item" aria-label="Node.js">
                <span className="font-mono text-sm font-semibold tracking-wider opacity-80 text-white">NODE.JS</span>
              </div>
            </div>
          </div>

          <StatsGrid />
        </div>
      </section>

      {/* Section 3: Services */}
      <section id="services">
        <div className="container">
          <div>
            <span className="section-tag">Capabilities</span>
            <h2 className="section-title gradient-text">High-Performance Technical Capabilities.</h2>
            <p className="section-desc">We don't rely on templated shortcuts. Every line of code, interactive animation, and cloud deployment pipeline is optimized for user retention and conversion efficiency.</p>
          </div>

          <div className="services-grid">
            {services.map((service, idx) => {
              const isLarge = idx === 0 || idx === 3;
              return (
                <div 
                  key={service.id} 
                  className={`service-card ${isLarge ? 'service-card-large' : ''} ${idx === 1 ? 'blue' : idx === 2 ? 'purple' : ''}`}
                >
                  <div className="service-icon-wrap">
                    {service.icon === 'layers' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><polygon points="12 2 2 7 12 12 22 7 12 2"></polygon><polyline points="2 17 12 22 22 17"></polyline><polyline points="2 12 12 17 22 12"></polyline></svg>
                    )}
                    {service.icon === 'box' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 16V8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16z"></path><polyline points="3.27 6.96 12 12.01 20.73 6.96"></polyline><line x1="12" y1="22.08" x2="12" y2="12"></line></svg>
                    )}
                    {service.icon === 'database' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><ellipse cx="12" cy="5" rx="9" ry="3"></ellipse><path d="M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"></path><path d="M3 12c0 1.66 4 3 9 3s9-1.34 9-3"></path></svg>
                    )}
                    {service.icon === 'server' && (
                      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><rect x="2" y="2" width="20" height="8" rx="2" ry="2"></rect><rect x="2" y="14" width="20" height="8" rx="2" ry="2"></rect><line x1="6" y1="6" x2="6.01" y2="6"></line><line x1="6" y1="18" x2="6.01" y2="18"></line></svg>
                    )}
                  </div>
                  
                  <div className="service-body">
                    <h3 className="service-card-title">{service.title}</h3>
                    <p className="service-card-desc">{service.description}</p>
                    
                    <ul className="service-benefits">
                      {service.benefits.map((benefit, bIdx) => (
                        <li key={bIdx} className="service-benefit-item">
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round"><polyline points="20 6 9 17 4 12"></polyline></svg>
                          {benefit}
                        </li>
                      ))}
                    </ul>
                    
                    <div className="service-tech-tags">
                      {service.technologies.map((tech, tIdx) => (
                        <span key={tIdx} className="tech-tag">{tech}</span>
                      ))}
                    </div>

                    <Link href={`/services/${service.slug}`} className="service-cta">
                      Explore Vertical
                      <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Section 3.5: About Kelvyra */}
      <section id="about" className="border-t border-b border-white/5 py-20 bg-white/[0.01]">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-12 items-start">
            <div className="space-y-6">
              <div>
                <span className="section-tag">Company</span>
                <h2 className="section-title gradient-text mt-1">About Kelvyra</h2>
                <h3 className="text-xl font-bold font-display text-white mt-4 mb-2">Engineering Digital Systems That Businesses Can Depend On</h3>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                Kelvyra is an engineering company focused on designing and building modern digital systems that are fast, secure, and built for long-term growth.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                We believe software should be more than visually impressive—it should solve real business problems, perform reliably under scale, and remain maintainable as businesses evolve.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                Our approach combines thoughtful architecture, clean development practices, and modern technologies to create web platforms, AI-powered automation, and business systems that deliver measurable value.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                Every project is engineered with performance, security, scalability, and user experience as core priorities—not afterthoughts.
              </p>
              <p className="text-sm text-gray-300 leading-relaxed">
                Whether it's a high-performance website, a custom SaaS platform, an internal business tool, or an AI-driven workflow, Kelvyra focuses on building technology that supports real business objectives and long-term success.
              </p>
              <div className="border-t border-white/5 pt-6 mt-6">
                <span className="text-xs text-gray-500 font-mono uppercase tracking-wider block mb-2">Our Mission</span>
                <p className="text-sm text-gray-300 italic">
                  "To help businesses build reliable, high-performance digital products that create long-term value through thoughtful engineering and modern technology."
                </p>
              </div>
            </div>

            <div className="space-y-8">
              {/* Principles Block */}
              <div className="border border-white/5 rounded-2xl p-6 bg-black/40 backdrop-blur-sm">
                <h3 className="text-lg font-bold font-display text-white mb-4">Our Principles</h3>
                <ul className="space-y-4">
                  <li className="flex flex-col gap-1">
                    <strong className="text-[#10b981] font-display text-sm">Engineering First</strong>
                    <p className="text-xs text-gray-400">Every decision is driven by architecture, maintainability, and long-term reliability.</p>
                  </li>
                  <li className="flex flex-col gap-1">
                    <strong className="text-[#10b981] font-display text-sm">Performance by Default</strong>
                    <p className="text-xs text-gray-400">Fast loading, responsive interfaces, and optimized systems are built into every project.</p>
                  </li>
                  <li className="flex flex-col gap-1">
                    <strong className="text-[#10b981] font-display text-sm">Security Built In</strong>
                    <p className="text-xs text-gray-400">Security is considered from the beginning of development, not added at the end.</p>
                  </li>
                  <li className="flex flex-col gap-1">
                    <strong className="text-[#10b981] font-display text-sm">Scalable Foundations</strong>
                    <p className="text-xs text-gray-400">We build systems that can grow alongside your business instead of requiring complete rebuilds later.</p>
                  </li>
                  <li className="flex flex-col gap-1">
                    <strong className="text-[#10b981] font-display text-sm">Business Focused</strong>
                    <p className="text-xs text-gray-400">Technology is only valuable when it creates measurable business impact.</p>
                  </li>
                </ul>
              </div>

              {/* Why Choose Us Block */}
              <div className="border border-white/5 rounded-2xl p-6 bg-black/40 backdrop-blur-sm">
                <h3 className="text-lg font-bold font-display text-white mb-4">Why Businesses Choose Kelvyra</h3>
                <ul className="space-y-2 text-xs text-gray-400 font-mono">
                  <li className="flex items-start gap-2">
                    <span className="text-[#10b981] font-bold">✓</span>
                    <span>Custom-built solutions instead of generic templates</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#10b981] font-bold">✓</span>
                    <span>Modern technologies and scalable architecture</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#10b981] font-bold">✓</span>
                    <span>Transparent development process</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#10b981] font-bold">✓</span>
                    <span>Performance-focused engineering</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#10b981] font-bold">✓</span>
                    <span>Long-term technical partnership</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-[#10b981] font-bold">✓</span>
                    <span>Clean, maintainable code built for future growth</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 4: Why Kelvyra */}
      <section id="why-us">
        <div className="container">
          <div>
            <span className="section-tag">Engineering Standard</span>
            <h2 className="section-title gradient-text">Engineered for Results, Not Just Aesthetics.</h2>
            <p className="section-desc">Compare our engineering benchmarks against typical agency templates. We focus on core vitals that directly impact client conversion metrics.</p>
          </div>

          <div className="why-comparison">
            {/* Standard Agency */}
            <div className="comparison-column standard">
              <span className="comparison-badge red">The Standard Agency Way</span>
              <h3 className="comparison-header">Generic Framework Bloat</h3>
              
              <ul className="comparison-list">
                <li className="comparison-item">
                  <div className="comparison-icon red">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </div>
                  <div className="comparison-text">
                    <span className="comparison-title-sm">Template Plagiarism</span>
                    <span className="comparison-desc-sm">Re-using generic UI wrappers resulting in slow load times and bloated scripts.</span>
                  </div>
                </li>
                <li className="comparison-item">
                  <div className="comparison-icon red">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
                  </div>
                  <div className="comparison-text">
                    <span className="comparison-title-sm">Neglected Core Web Vitals</span>
                    <span className="comparison-desc-sm">No asset compression, poor SEO structure, and unoptimized layout shifts (CLS).</span>
                  </div>
                </li>
              </ul>
            </div>

            {/* Kelvyra */}
            <div className="comparison-column kelvyra">
              <span className="comparison-badge emerald">The Kelvyra Way</span>
              <h3 className="comparison-header">High-Performance Craft</h3>
              
              <ul className="comparison-list">
                <li className="comparison-item">
                  <div className="comparison-icon emerald">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <div className="comparison-text">
                    <span className="comparison-title-sm">Custom Ground-Up Architecture</span>
                    <span className="comparison-desc-sm">Zero template reliance. Every pixel and component is hand-crafted and highly optimized.</span>
                  </div>
                </li>
                <li className="comparison-item">
                  <div className="comparison-icon emerald">
                    <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3"><polyline points="20 6 9 17 4 12"></polyline></svg>
                  </div>
                  <div className="comparison-text">
                    <span className="comparison-title-sm">Lighthouse 100/100 Guarantee</span>
                    <span className="comparison-desc-sm">We strictly enforce sub-second load times, semantic HTML5 structure, and full WCAG accessibility.</span>
                  </div>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* Section 5: Development Process (Timeline) */}
      <section id="process">
        <div className="container">
          <div>
            <span className="section-tag">Timeline</span>
            <h2 className="section-title gradient-text">Our Execution Protocol: Audit to Edge Deployment.</h2>
            <p className="section-desc">A structured, seven-step engineering process designed to eliminate project risk, align layout intent, and guarantee 100/100 Core Web Vitals.</p>
          </div>

          <ProcessTimeline />
        </div>
      </section>



      {/* Section 7: Industries */}
      <section id="industries">
        <div className="container">
          <div>
            <span className="section-tag">Focus Sectors</span>
            <h2 className="section-title gradient-text">Domain-Specific Architecture Verticals.</h2>
            <p className="section-desc">Bespoke digital platforms engineered to meet the strict security protocols, HIPAA guidelines, and high-concurrency needs of modern sectors.</p>
          </div>

          <div className="industries-grid">
            <div className="industry-card">
              <div className="industry-illustration">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="25" y="25" width="50" height="50" rx="10" stroke="var(--primary-emerald)" strokeWidth="4" strokeDasharray="8 4"/>
                  <path d="M50 15L75 40L50 65" stroke="var(--accent-blue)" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="industry-name">Startups</h3>
                <p className="industry-desc">High-speed MVPs built with scalable foundations to handle rapid user growth cycles.</p>
              </div>
            </div>

            <div className="industry-card">
              <div className="industry-illustration">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M50 20V80M20 50H80" stroke="var(--primary-emerald)" strokeWidth="6" strokeLinecap="round"/>
                  <circle cx="50" cy="50" r="35" stroke="var(--secondary-purple)" strokeWidth="4"/>
                </svg>
              </div>
              <div>
                <h3 className="industry-name">Healthcare</h3>
                <p className="industry-desc">Strictly secure, HIPAA-compliant patient management portals and data analytics pipelines.</p>
              </div>
            </div>

            <div className="industry-card">
              <div className="industry-illustration">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 75H80M30 75V40M50 75V30M70 75V50" stroke="var(--accent-blue)" strokeWidth="5" strokeLinecap="round"/>
                  <path d="M20 30L50 15L80 30" stroke="var(--primary-emerald)" strokeWidth="5" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="industry-name">Finance</h3>
                <p className="industry-desc">Secure payment systems, visual asset charts, and real-time transaction pipelines.</p>
              </div>
            </div>

            <div className="industry-card">
              <div className="industry-illustration">
                <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M20 35L50 20L80 35L50 50L20 35Z" stroke="var(--secondary-purple)" strokeWidth="4" strokeLinejoin="round"/>
                  <path d="M30 45V70C30 75 50 80 50 80C50 80 70 75 70 70V45" stroke="var(--primary-emerald)" strokeWidth="4" strokeLinecap="round"/>
                </svg>
              </div>
              <div>
                <h3 className="industry-name">Education</h3>
                <p className="industry-desc">Immersive interactive training modules, courses engines, and student dashboard grids.</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Section 9: FAQ accordion */}
      <section id="faq">
        <div className="container">
          <div style={{ textAlign: 'center' }}>
            <span className="section-tag">FAQ</span>
            <h2 className="section-title gradient-text">Frequently Asked Questions.</h2>
            <p className="section-desc" style={{ margin: '0 auto 4rem auto' }}>Clear, transparent answers regarding codebase ownership, performance audits, and SLA engineering cycles.</p>
          </div>

          <FaqSection />
        </div>
      </section>

      {/* Section 10: Final CTA */}
      <section id="final-cta">
        <div className="container">
          <div className="final-cta-wrap">
            <h2 className="final-cta-title gradient-text">Secure Your Next<br />Engineering Cycle.</h2>
            <p className="final-cta-desc">Review our availability. Start with a comprehensive, technical audit of your current system latency and rendering bottlenecks.</p>
            <div className="final-cta-actions">
              <InquiryButton className="btn btn-primary">Book Discovery Call</InquiryButton>
              <InquiryButton className="btn btn-secondary">Start Project</InquiryButton>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
