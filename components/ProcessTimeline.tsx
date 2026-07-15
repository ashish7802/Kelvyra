'use client';

import React, { useEffect, useState, useRef } from 'react';

const steps = [
  {
    num: '01',
    tag: '01 / DISCOVERY',
    title: 'Technical Discovery & Audits',
    desc: 'We analyze your current product performance, review codebase structures, map user flows, and identify latency issues.',
  },
  {
    num: '02',
    tag: '02 / STRATEGY',
    title: 'System Architecture Strategy',
    desc: 'We compile architectural blueprints detailing database schemas, backend routing protocols, and CDN deployment patterns.',
  },
  {
    num: '03',
    tag: '03 / DESIGN',
    title: 'High-Fidelity Interface Design',
    desc: 'We craft bespoke visual concepts in Figma matching premium design parameters (typography rhythm, dark-mode styling, spacing systems).',
  },
  {
    num: '04',
    tag: '04 / DEVELOPMENT',
    title: 'Frontend & Backend Construction',
    desc: 'Writing high-performance Next.js Server Components, optimizing rendering hooks, and building secure database services.',
  },
  {
    num: '05',
    tag: '05 / TESTING',
    title: 'Automated Testing & Audits',
    desc: 'Rigorous validation sweeps including unit testing, Playwright E2E browser runs, WCAG accessibility checks, and security audits.',
  },
  {
    num: '06',
    tag: '06 / LAUNCH',
    title: 'Vercel & AWS CDN Deployment',
    desc: 'Automated build runs, setting up Edge middleware routing rules, configuring SSL certificates, and going live on global CDNs.',
  },
  {
    num: '07',
    tag: '07 / OPTIMIZATION',
    title: 'Core Web Vitals Iteration',
    desc: 'Ongoing telemetry analysis, code-splitting chunks checks, image assets refactoring, and optimizing server query response latency.',
  }
];

export default function ProcessTimeline() {
  const [progressHeight, setProgressHeight] = useState(0);
  const [activeIndex, setActiveIndex] = useState(-1);
  const containerRef = useRef<HTMLDivElement>(null);
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    const handleScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const triggerPoint = window.innerHeight * 0.75;
      
      let activeCount = 0;
      itemRefs.current.forEach((item, index) => {
        if (item) {
          const itemRect = item.getBoundingClientRect();
          if (itemRect.top < triggerPoint) {
            activeCount = index + 1;
          }
        }
      });

      setActiveIndex(activeCount - 1);
      
      // Calculate scroll progress percentage through the timeline container
      const scrolled = window.scrollY + window.innerHeight * 0.5 - (rect.top + window.scrollY);
      const total = rect.height;
      const pct = Math.max(0, Math.min((scrolled / total) * 100, 100));
      setProgressHeight(pct);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Trigger once on mount

    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <div ref={containerRef} className="timeline-container">
      <div className="timeline-line"></div>
      <div 
        className="timeline-progress" 
        style={{ height: `${progressHeight}%` }}
      ></div>

      {steps.map((step, idx) => (
        <div 
          key={step.num}
          ref={el => { itemRefs.current[idx] = el; }}
          className={`timeline-item ${idx <= activeIndex ? 'active' : ''}`}
        >
          <div className="timeline-node"></div>
          <div className="timeline-content-wrap">
            <div className="timeline-card">
              <span className="timeline-step-tag">{step.tag}</span>
              <h3 className="timeline-card-title">{step.title}</h3>
              <p className="timeline-card-desc">{step.desc}</p>
            </div>
          </div>
          <div className="timeline-number-wrap">
            <div className="timeline-number">{step.num}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
