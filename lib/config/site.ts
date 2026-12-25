export interface ServiceItem {
  id: string;
  slug: string;
  title: string;
  description: string;
  shortDescription: string;
  problem: string;
  solution: string;
  deliverables: string[];
  technologies: string[];
  operationalValue: string;
  targetAudience: string;
  category: 'web' | 'lead-generation' | 'ai-systems' | 'optimization' | 'support';
  pillar: 'web-development' | 'lead-generation';
}

export interface ProcessStep {
  step: string;
  number: string;
  title: string;
  description: string;
  deliverable: string;
  deliverables: string[];
}

export interface FaqItem {
  question: string;
  answer: string;
  category: string;
}

export interface VerifiedProject {
  id: string;
  slug: string;
  title: string;
  category: string;
  projectType: string;
  summary: string;
  challenge: string;
  solution: string;
  deliverables: string[];
  technologies: string[];
  featured: boolean;
  published: boolean;
  liveUrl?: string;
}

export const ENGAGEMENT_SCOPES = [
  {
    id: 'one-time-project',
    label: 'One-Time Project',
    description: 'A standalone website build, web application, or one-time verified B2B prospect list.',
  },
  {
    id: 'ongoing-monthly',
    label: 'Ongoing Monthly Support',
    description: 'Continuous website maintenance or recurring monthly B2B lead research and enrichment.',
  },
  {
    id: 'multi-phase',
    label: 'Multi-Phase Delivery',
    description: 'Phased engineering milestones or staged multi-market B2B data research.',
  },
  {
    id: 'custom-scope',
    label: 'Custom Scope',
    description: 'Tailored deliverables and timeline structured around your exact project requirements.',
  },
];

export const TIMELINE_OPTIONS = [
  { id: 'urgent', label: 'Immediate (< 3 Weeks)', note: 'Expedited kickoff' },
  { id: 'standard', label: '1 - 2 Months', note: 'Standard delivery cycle' },
  { id: 'flexible', label: '2 - 3 Months', note: 'Phased milestone delivery' },
  { id: 'planning', label: 'Planning Ahead (3+ Months)', note: 'Exploratory & architecture phase' },
];

export const CANONICAL_HOST = 'www.kelvyra.in';
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || `https://${CANONICAL_HOST}`).replace(/\/$/, '');

export const SITE_CONFIG = {
  name: 'Kelvyra',
  tagline: 'High-converting websites and verified B2B lead generation that power predictable growth.',
  description:
    'Kelvyra is a digital growth partner specializing in custom Web Development and B2B Lead Generation & Data Research. We build fast, conversion-focused websites and supply verified decision-maker prospect lists, CRM-ready data, and custom ICP research.',
  industry: 'Web Development & B2B Lead Generation Agency',
  founded: '2026',
  headquarters: {
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    country: 'India',
    formatted: 'Lucknow, Uttar Pradesh, India',
    workingModel: 'Based in Lucknow, Kelvyra serves businesses exclusively in India. We do not offer international or worldwide services.',
  },
  contact: {
    email: 'contact@kelvyra.in',
    linkedin: 'https://www.linkedin.com/company/kelvyra/',
    liveUrl: SITE_URL,
    responseSla: 'Inquiries acknowledged within 24 business hours.',
    operatingNote: 'Remote operations. Communications conducted via email and asynchronous project boards. All engagements are custom-scoped.',
  },
  nav: [
    { label: 'Web Development', href: '/web-development' },
    { label: 'Lead Generation', href: '/lead-generation' },
    { label: 'Services', href: '/services' },
    { label: 'Our Work', href: '/work' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  engagementScopes: ENGAGEMENT_SCOPES,
  timelineOptions: TIMELINE_OPTIONS,
  services: [
    {
      id: 'conversion-focused-websites',
      slug: 'conversion-focused-websites',
      title: 'Conversion-Focused Business Websites',
      description: 'Modern corporate websites architected to establish credibility, rank on search engines, and capture high-intent inbound inquiries.',
      shortDescription: 'Modern corporate websites architected to establish credibility and capture high-intent inquiries.',
      problem:
        'Many corporate websites suffer from excessive third-party scripts, slow mobile loading times, and ambiguous messaging that fails to guide visitors to contact.',
      solution:
        'We build custom Next.js web applications with clean structure, responsive typography, and structured inquiry workflows.',
      deliverables: [
        'Custom Next.js & TypeScript architecture',
        'Responsive layout for mobile and desktop viewports',
        'Search engine metadata and semantic structure',
        'Direct connection to lead capture forms',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'Supabase'],
      operationalValue: 'Provides an intentional, modern online touchpoint for inbound prospects.',
      targetAudience: 'Growing B2B service firms, consultancies, and independent practices.',
      category: 'web',
      pillar: 'web-development',
    },
    {
      id: 'ai-lead-intelligence-systems',
      slug: 'ai-lead-intelligence-systems',
      title: 'AI Lead Intelligence & Scoring Systems',
      description: 'Automated qualification pipelines that score incoming inquiries and route high-value leads immediately to your team.',
      shortDescription: 'Automated qualification pipelines that score incoming inquiries and route high-value leads immediately.',
      problem:
        'Inbound inquiries frequently arrive without structured qualification, making it difficult to prioritize high-intent opportunities efficiently.',
      solution:
        'We implement deterministic and AI-assisted scoring engines that evaluate project readiness, synthesize project briefs, and alert administrators.',
      deliverables: [
        'Multi-step intake questionnaire',
        'Deterministic lead scoring logic (0-100 fit rating)',
        'Executive lead brief generation',
        'Administrative alerts and prospect confirmations',
      ],
      technologies: ['Node.js', 'Next.js', 'Supabase', 'Resend', 'Gemini API'],
      operationalValue: 'Organizes inbound inquiries and helps sales teams focus on verified high-intent leads.',
      targetAudience: 'Service providers and technical agencies managing inbound sales flows.',
      category: 'ai-systems',
      pillar: 'web-development',
    },
    {
      id: 'custom-web-applications',
      slug: 'custom-web-applications',
      title: 'Custom Web Applications & Dashboards',
      description: 'Tailored client portals, operations dashboards, and bespoke software systems.',
      shortDescription: 'Tailored client portals, operations dashboards, and bespoke software systems.',
      problem:
        'Standard off-the-shelf software often lacks required customization, leaving teams relying on disconnected spreadsheets and manual handoffs.',
      solution:
        'We develop bespoke full-stack applications with PostgreSQL database schemas, authenticated access controls, and custom administrative interfaces.',
      deliverables: [
        'User authentication with role-based access control',
        'Relational database architecture & security policies',
        'Data tables with search, status filtering, and sorting',
        'CSV export functionality for data portability',
      ],
      technologies: ['Next.js', 'TypeScript', 'Supabase', 'PostgreSQL', 'Tailwind CSS'],
      operationalValue: 'Centralizes operational workflows in dedicated, maintainable software.',
      targetAudience: 'Operational teams requiring custom software interfaces.',
      category: 'web',
      pillar: 'web-development',
    },
    {
      id: 'ecommerce-development',
      slug: 'ecommerce-development',
      title: 'High-Performance eCommerce Stores',
      description: 'Clean online stores engineered for fast product browsing and streamlined order workflows.',
      shortDescription: 'Clean online stores engineered for fast product browsing and streamlined order workflows.',
      problem:
        'Sluggish product pages and complex checkout forms create friction that reduces customer purchase completion.',
      solution:
        'We develop fast, responsive eCommerce frontends with clear product displays, search filtering, and payment gateway integration.',
      deliverables: [
        'Fast product catalog browsing and category filters',
        'Mobile-optimized checkout process',
        'Payment gateway integration (Stripe / Razorpay)',
        'Transactional notification triggers',
      ],
      technologies: ['Next.js', 'React', 'TypeScript', 'Payment Gateway APIs', 'Supabase'],
      operationalValue: 'Reduces friction in online catalog navigation and purchase flows.',
      targetAudience: 'Product brands and specialized retailers.',
      category: 'web',
      pillar: 'web-development',
    },
    {
      id: 'website-redesign-optimization',
      slug: 'website-redesign-optimization',
      title: 'Website Redesign & Speed Optimization',
      description: 'Modernizing legacy websites with clean codebases, improved loading performance, and updated visual hierarchy.',
      shortDescription: 'Modernizing legacy websites with clean codebases, improved loading performance, and updated visual hierarchy.',
      problem:
        'Older websites built on heavy legacy platforms frequently suffer from code bloat, poor mobile usability, and declining technical performance.',
      solution:
        'We rebuild websites using modern frameworks, removing unnecessary scripts and redesigning layouts for contemporary devices.',
      deliverables: [
        'Codebase modernization using modern component standards',
        'Asset optimization and script reduction',
        'URL structure preservation and redirect planning',
        'Responsive layout redesign across screen sizes',
      ],
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      operationalValue: 'Improves user experience and technical maintainability across all devices.',
      targetAudience: 'Businesses seeking to modernize an existing web presence.',
      category: 'optimization',
      pillar: 'web-development',
    },
    {
      id: 'maintenance-post-launch-support',
      slug: 'maintenance-post-launch-support',
      title: 'Website Maintenance & Post-Launch Support',
      description: 'Ongoing technical maintenance, software dependency updates, security reviews, and incremental improvements.',
      shortDescription: 'Ongoing technical maintenance, software dependency updates, security reviews, and incremental improvements.',
      problem:
        'Web applications require ongoing dependency updates, security monitoring, and regular maintenance to remain stable over time.',
      solution:
        'We provide structured maintenance retainers, reviewing system health, applying software patches, and implementing requested adjustments.',
      deliverables: [
        'Routine dependency updates and framework patches',
        'Database backup verification and audit logs',
        'Technical performance and error monitoring',
        'Scheduled technical reviews and code enhancements',
      ],
      technologies: ['GitHub', 'Supabase', 'Next.js', 'Vercel'],
      operationalValue: 'Helps keep production digital systems up to date, stable, and secure.',
      targetAudience: 'Companies requiring ongoing engineering maintenance for mission-critical web assets.',
      category: 'support',
      pillar: 'web-development',
    },
    {
      id: 'verified-b2b-prospect-lists',
      slug: 'verified-b2b-prospect-lists',
      title: 'Verified B2B Prospect Lists',
      description: 'Targeted prospect lists of Founders, CEOs, VPs, and key decision-makers with verified business emails and direct LinkedIn profiles.',
      shortDescription: 'Targeted prospect lists of Founders, CEOs, and decision-makers with verified contact details.',
      problem:
        'Generic scraped databases are full of bounced emails, outdated job titles, and irrelevant contacts that waste outbound sales cycles and hurt domain reputation.',
      solution:
        'We manually research and multi-step verify decision-maker contacts tailored to your exact target roles, company size, and geography.',
      deliverables: [
        'Decision-maker contacts (Founders, CEOs, Directors, Heads of Dept.)',
        'Syntax, MX, and SMTP-verified work email addresses',
        'Verified LinkedIn profile URLs and company domains',
        'Delivered in clean CSV, Excel, or Google Sheets format',
      ],
      technologies: ['Manual Research', 'Email Verification', 'LinkedIn Intelligence', 'CRM Export'],
      operationalValue: 'Equips outbound teams with accurate, bounce-minimized prospect lists ready for immediate outreach.',
      targetAudience: 'B2B agencies, SaaS teams, and service businesses running outbound campaigns.',
      category: 'lead-generation',
      pillar: 'lead-generation',
    },
    {
      id: 'b2b-data-entry-cleaning',
      slug: 'b2b-data-entry-cleaning',
      title: 'B2B Data Entry, Cleaning & Formatting',
      description: 'Structured data entry, deduplication, standardization, and formatting to transform messy spreadsheets into CRM-ready sheets.',
      shortDescription: 'Deduplicated, standardized, CRM-ready spreadsheets built from raw or fragmented business data.',
      problem:
        'Inconsistent formatting, duplicate rows, missing fields, and unstandardized phone or location columns break CRM imports and stall sales operations.',
      solution:
        'We audit, clean, deduplicate, and normalize your B2B datasets into strict, import-ready schemas for HubSpot, Salesforce, Pipedrive, or Airtable.',
      deliverables: [
        'Duplicate removal and record merging',
        'Consistent column formatting (names, titles, domains, locations)',
        'Missing field research and validation checks',
        'CRM-ready CSV / XLSX import templates',
      ],
      technologies: ['Data Normalization', 'Deduplication', 'Google Sheets', 'CRM Schemas'],
      operationalValue: 'Eliminates manual spreadsheet cleanup and keeps your CRM database accurate and usable.',
      targetAudience: 'Sales ops teams, founders, and agencies managing large contact or account databases.',
      category: 'lead-generation',
      pillar: 'lead-generation',
    },
    {
      id: 'contact-company-enrichment',
      slug: 'contact-company-enrichment',
      title: 'Contact & Company Data Enrichment',
      description: 'Appending missing decision-maker emails, job titles, company headcount, industry tags, and tech stack signals to existing account lists.',
      shortDescription: 'Appending verified emails, roles, headcount, and firmographics to your existing lead lists.',
      problem:
        'Partial lead lists—such as company-only exports or outdated event rosters—lack the direct contact points and firmographic context needed to personalize outreach.',
      solution:
        'We enrich your existing domains and contact rows with verified executive emails, role details, company size, headquarters, and relevant business signals.',
      deliverables: [
        'Direct decision-maker email and title matching',
        'Company firmographics (headcount, industry, location)',
        'Website, LinkedIn, and social profile verification',
        'Structured enrichment columns appended to your source sheet',
      ],
      technologies: ['Firmographic Research', 'Domain Matching', 'SMTP Validation', 'Structured Sheets'],
      operationalValue: 'Turns incomplete account lists into actionable, personalized outreach pipelines.',
      targetAudience: 'Revenue teams, SDRs, and B2B marketers working with partial CRM or event lists.',
      category: 'lead-generation',
      pillar: 'lead-generation',
    },
    {
      id: 'custom-icp-lead-research',
      slug: 'custom-icp-lead-research',
      title: 'Custom ICP & Industry-Specific Lead Research',
      description: 'Deep, bespoke market and account research built around your Ideal Customer Profile, niche industry vertical, and buying signals.',
      shortDescription: 'Bespoke account and prospect research tailored to your exact Ideal Customer Profile and niche.',
      problem:
        'Standard filter-based directories miss niche verticals, local service markets, and nuanced qualification criteria like tech stack or hiring activity.',
      solution:
        'We build custom research workflows around your exact ICP—identifying qualified companies by industry, geography, digital presence, or operational signals.',
      deliverables: [
        'ICP-aligned account discovery across niche industries',
        'Qualification notes and custom research attributes per lead',
        'Multi-contact mapping per target account',
        'Dedicated, project-based delivery with clear QA checks',
      ],
      technologies: ['ICP Mapping', 'Market Research', 'Boolean Sourcing', 'Multi-Source QA'],
      operationalValue: 'Surfaces high-fit prospects in specialized markets that automated directories overlook.',
      targetAudience: 'B2B founders, consultancies, and vertical SaaS companies targeting niche markets.',
      category: 'lead-generation',
      pillar: 'lead-generation',
    },
  ] as ServiceItem[],
  webProcess: [
    {
      step: '01',
      number: '01',
      title: 'Discovery',
      description:
        'We audit your business goals, user journeys, technical requirements, and SEO structure before writing any code.',
      deliverable: 'Technical scope outline and page hierarchy.',
      deliverables: [
        'Requirements & sitemap architecture',
        'Conversion flow & UX planning',
        'Custom project milestone plan',
      ],
    },
    {
      step: '02',
      number: '02',
      title: 'Design',
      description:
        'We craft clean, high-contrast responsive layouts, component systems, and clear messaging tailored to your brand.',
      deliverable: 'Responsive UI system and interactive layouts.',
      deliverables: [
        'Mobile-first responsive layout system',
        'Accessible typography & component hierarchy',
        'Interactive state & form UX design',
      ],
    },
    {
      step: '03',
      number: '03',
      title: 'Build',
      description:
        'We engineer your website or web application in Next.js, React, and TypeScript with clean backend integrations.',
      deliverable: 'Production-grade codebase and connected forms.',
      deliverables: [
        'Next.js & TypeScript frontend engineering',
        'Database, auth, or form API integration',
        'Performance & SEO metadata setup',
      ],
    },
    {
      step: '04',
      number: '04',
      title: 'Launch',
      description:
        'We run cross-browser, mobile, and Core Web Vitals checks before deploying to production with post-launch support.',
      deliverable: 'Live production deployment and handoff.',
      deliverables: [
        'Cross-device & browser QA testing',
        'Production edge deployment',
        'Documentation & post-launch support',
      ],
    },
  ] as ProcessStep[],
  leadGenProcess: [
    {
      step: '01',
      number: '01',
      title: 'ICP Definition',
      description:
        'We lock in your Ideal Customer Profile—target industries, company headcount, geographies, and decision-maker titles.',
      deliverable: 'Structured ICP criteria and target schema.',
      deliverables: [
        'Target role & seniority mapping',
        'Industry, headcount & region filters',
        'Required spreadsheet / CRM column schema',
      ],
    },
    {
      step: '02',
      number: '02',
      title: 'Research & Extraction',
      description:
        'We manually research and source qualified companies and decision-makers (Founders, CEOs, VPs) across trusted channels.',
      deliverable: 'Targeted prospect and account dataset.',
      deliverables: [
        'Manual account & decision-maker sourcing',
        'LinkedIn & company domain matching',
        'Firmographic & qualification attributes',
      ],
    },
    {
      step: '03',
      number: '03',
      title: 'Verification',
      description:
        'Every email and record undergoes syntax, MX, and deliverability checks plus deduplication to eliminate bounces.',
      deliverable: 'Bounce-minimized, deduplicated lead list.',
      deliverables: [
        'Multi-step email syntax & SMTP validation',
        'Duplicate removal & record merging',
        'Role & active-company accuracy checks',
      ],
    },
    {
      step: '04',
      number: '04',
      title: 'CRM-Ready Delivery',
      description:
        'We standardize columns, formatting, and naming conventions and deliver clean CSV, Excel, or Google Sheets ready for import.',
      deliverable: 'Clean, import-ready B2B prospect sheet.',
      deliverables: [
        'Normalized columns for HubSpot / Salesforce / Pipedrive',
        'Clean CSV, XLSX, or Google Sheets handoff',
        'Final QA audit against your ICP brief',
      ],
    },
  ] as ProcessStep[],
  process: [
    {
      step: '01',
      number: '01',
      title: 'Discovery, ICP & Architecture',
      description:
        'We review your business goals, target audience or Ideal Customer Profile (ICP), and functional or data specifications before execution begins.',
      deliverable: 'Project scope outline, system hierarchy, or target ICP & schema.',
      deliverables: [
        'Technical or data scope outline',
        'Page hierarchy or ICP criteria mapping',
        'Custom project-based milestone plan',
      ],
    },
    {
      step: '02',
      number: '02',
      title: 'Engineering & Data Research',
      description:
        'For web builds, we craft custom Next.js and TypeScript interfaces. For lead generation, we source and verify decision-maker contacts and company datasets.',
      deliverable: 'Production codebase or verified prospect & company research dataset.',
      deliverables: [
        'Custom Next.js component engineering',
        'Manual B2B prospect & account research',
        'Multi-source contact & firmographic matching',
      ],
    },
    {
      step: '03',
      number: '03',
      title: 'Integration, Cleaning & QA',
      description:
        'We connect intake forms, lead scoring, and CRM-ready formatting—deduplicating records, validating emails, and verifying responsive layouts.',
      deliverable: 'Connected backend intake, email verification, and CRM-ready formatting.',
      deliverables: [
        'Structured intake & lead scoring logic',
        'Email validation & duplicate removal',
        'CRM-ready CSV / Sheets normalization',
      ],
    },
    {
      step: '04',
      number: '04',
      title: 'Verification & Delivery',
      description:
        'We run cross-browser audits, data accuracy checks, and final QA before deploying your web platform or delivering your verified B2B lead sheets.',
      deliverable: 'Production deployment or clean, ready-to-import B2B lead deliverables.',
      deliverables: [
        'Cross-device testing & data accuracy QA',
        'Edge deployment or structured sheet handoff',
        'Clear documentation & post-delivery support',
      ],
    },
  ] as ProcessStep[],
  verifiedProjects: [
    {
      id: 'proj-ai-lead-system',
      slug: 'ai-lead-intelligence-dashboard',
      title: 'AI Lead Intelligence Dashboard',
      category: 'Internal Systems & Automation',
      projectType: 'Concept Project / Product Demo',
      summary:
        'An operational lead qualification and triage interface developed by Kelvyra to demonstrate real-time scoring, status pipelines, and AI briefings.',
      challenge:
        'Demonstrating how multi-attribute intake forms can be connected to real-time scoring algorithms without relying on third-party manual spreadsheets.',
      solution:
        'Architected a full-stack demo featuring multi-step intake, deterministic 0-100 scoring, administrative pipeline boards, and sanitized CSV exports.',
      deliverables: [
        'Multi-step prospect intake workflow',
        'Deterministic scoring engine (0-100 rating)',
        'Admin lead management board with status pipeline',
        'Sanitized CSV export functionality',
      ],
      technologies: ['Next.js', 'TypeScript', 'Supabase PostgreSQL', 'Resend', 'Tailwind CSS'],
      featured: true,
      published: true,
    },
    {
      id: 'proj-kanan-dental',
      slug: 'kanan-dental',
      title: 'Kanan Dental Practice Platform',
      category: 'Healthcare & Clinical Web Demo',
      projectType: 'Concept Project / Product Demo',
      summary:
        'A healthcare web platform concept and patient inquiry workflow designed by Kelvyra to explore clinical accessibility and booking UX.',
      challenge:
        'Exploring how clinical practices can present treatments clearly while offering an accessible mobile inquiry flow.',
      solution:
        'Built a high-contrast healthcare concept featuring clear treatment sections, direct appointment requests, and mobile-optimized typography.',
      deliverables: [
        'Healthcare concept layout and navigation',
        'Procedure guide template and information cards',
        'Appointment inquiry form with validation',
        'Semantic HTML structure and accessible color contrast',
      ],
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      featured: true,
      published: true,
    },
    {
      id: 'proj-custom-business',
      slug: 'custom-business-website',
      title: 'Enterprise B2B Business Website',
      category: 'Corporate Web Demo',
      projectType: 'Concept Project / Product Demo',
      summary:
        'A corporate web concept built to explore high-contrast typography, capabilities showcases, and institutional credibility design.',
      challenge:
        'Designing a corporate digital presence that communicates technical depth without visual clutter or generic stock imagery.',
      solution:
        'Created a bespoke layout using disciplined neutral palettes, structured capability modules, and direct project inquiry pathways.',
      deliverables: [
        'B2B corporate concept homepage and service layouts',
        'Capabilities catalog with modular component structure',
        'Integrated inquiry flow with structured fields',
        'Responsive layout across mobile, tablet, and desktop',
      ],
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      featured: true,
      published: true,
    },
    {
      id: 'proj-portfolio-system',
      slug: 'portfolio-website',
      title: 'Creative Studio Portfolio Platform',
      category: 'Portfolio & Case Studies Demo',
      projectType: 'Concept Project / Product Demo',
      summary:
        'A studio portfolio architecture concept engineered to present technical builds with clean grid structures and restrained motion.',
      challenge:
        'Showcasing detailed technical projects with rapid page transitions and zero layout shifts.',
      solution:
        'Implemented lightweight, CSS-driven responsive grids and clear modal inspection views for project attributes.',
      deliverables: [
        'Portfolio showcase grid architecture',
        'Responsive media cards and tag systems',
        'Project modal inspection views',
        'Clean typographic styling and dark theme palette',
      ],
      technologies: ['Next.js', 'TypeScript', 'Tailwind CSS'],
      featured: false,
      published: true,
    },
  ] as VerifiedProject[],
  faq: [
    {
      question: 'Where is Kelvyra based and how do you work with clients?',
      answer:
        'Kelvyra is headquartered in Lucknow, Uttar Pradesh, India, and works exclusively with businesses in India. We do not take on international or worldwide projects. Communication is conducted via email and asynchronous project boards, with all inquiries acknowledged within 24 business hours.',
      category: 'working-model',
    },
    {
      question: 'What services does Kelvyra offer?',
      answer:
        'Kelvyra operates across two core pillars: custom Web Development (conversion-focused business websites, web applications, eCommerce, and redesigns) and B2B Lead Generation & Data Research (verified decision-maker prospect lists, data cleaning/formatting, contact enrichment, and custom ICP research).',
      category: 'strategy',
    },
    {
      question: 'How do you verify B2B leads and ensure data quality?',
      answer:
        'Every prospect list is built around your specific Ideal Customer Profile (ICP) using targeted research, role verification, and multi-step email validation. Records are deduplicated and formatted into clean, CRM-ready CSV or spreadsheet files so your team can start outreach without manual cleanup.',
      category: 'lead-generation',
    },
    {
      question: 'What technologies are used in your web development builds?',
      answer:
        'Our core engineering stack consists of Next.js (App Router), React, TypeScript, and Tailwind CSS on the frontend, with Supabase (PostgreSQL) for persistence, and Node.js or Python for backend workflows. We write custom code rather than relying on bloated visual page builders.',
      category: 'technical',
    },
    {
      question: 'How are projects scoped and priced?',
      answer:
        'All engagements—whether web development, B2B lead research, or a combined growth project—are custom-scoped based on your specific deliverables, volume, and timeline. Reach out via our contact form or email with your requirements for a tailored proposal.',
      category: 'timeline',
    },
    {
      question: 'Do you offer ongoing website maintenance and recurring data research?',
      answer:
        'Yes. We provide ongoing website maintenance for dependency updates and security reviews, as well as recurring or project-based B2B lead list building, data enrichment, and CRM hygiene.',
      category: 'support',
    },
  ] as FaqItem[],
  get faqs() {
    return this.faq;
  },
};
