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
  category: 'web' | 'ai-systems' | 'optimization' | 'support';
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

export const BUDGET_TIERS = [
  {
    id: 'standard',
    label: '$1,500 - $3,000 (₹1.25L - ₹2.5L)',
    description: 'Custom conversion-focused website with responsive layout and SEO foundations.',
  },
  {
    id: 'growth',
    label: '$3,000 - $6,000 (₹2.5L - ₹5L)',
    description: 'Custom web application or website connected to lead intake and CRM routing.',
  },
  {
    id: 'scale',
    label: '$6,000 - $15,000 (₹5L - ₹12L)',
    description: 'Automated lead qualification pipeline, custom portal, or role-based dashboard.',
  },
  {
    id: 'enterprise',
    label: '$15,000+ (₹12L+)',
    description: 'Comprehensive software platform with specialized architecture and dedicated engineering.',
  },
];

export const TIMELINE_OPTIONS = [
  { id: 'urgent', label: 'Immediate (< 3 Weeks)', note: 'Expedited kickoff' },
  { id: 'standard', label: '1 - 2 Months', note: 'Standard delivery cycle' },
  { id: 'flexible', label: '2 - 3 Months', note: 'Phased milestone delivery' },
  { id: 'planning', label: 'Planning Ahead (3+ Months)', note: 'Exploratory & architecture phase' },
];

export const SITE_CONFIG = {
  name: 'Kelvyra',
  tagline: 'Websites and AI lead systems that turn traffic into customers.',
  description:
    'Kelvyra builds high-converting websites and AI-powered lead generation systems for growing businesses. We create fast, SEO-ready websites connected to lead capture, qualification, scoring and automated follow-up systems.',
  industry: 'IT System Custom Software Development',
  founded: '2026',
  headquarters: {
    city: 'Lucknow',
    state: 'Uttar Pradesh',
    country: 'India',
    formatted: 'Lucknow, Uttar Pradesh, India',
    workingModel: 'Based in Lucknow and working remotely with clients across India and worldwide.',
  },
  contact: {
    email: 'kelvyra@outlook.com',
    linkedin: 'https://www.linkedin.com/company/kelvyra/',
    liveUrl: 'https://kelvyra.vercel.app/',
    responseSla: 'Inquiries acknowledged within 24 business hours.',
    operatingNote: 'Remote operations. Communications conducted via email, video calls, and asynchronous project boards.',
  },
  nav: [
    { label: 'Services', href: '/services' },
    { label: 'Our Work', href: '/work' },
    { label: 'How It Works', href: '/#process' },
    { label: 'About', href: '/about' },
    { label: 'Contact', href: '/contact' },
  ],
  budgetTiers: BUDGET_TIERS,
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
    },
  ] as ServiceItem[],
  process: [
    {
      step: '01',
      number: '01',
      title: 'Discovery & System Architecture',
      description:
        'We review your business goals, target audience, and functional specifications to establish a clear architectural plan before engineering begins.',
      deliverable: 'Technical architecture outline, page hierarchy, and qualification schema.',
      deliverables: [
        'System architecture outline',
        'Information hierarchy & flow design',
        'Intake schema definition',
      ],
    },
    {
      step: '02',
      number: '02',
      title: 'Design & Component Engineering',
      description:
        'We create a bespoke, typography-led interface built with Next.js and TypeScript, prioritizing clear hierarchy and responsive layout behavior.',
      deliverable: 'Production codebase structured with reusable components and responsive layouts.',
      deliverables: [
        'Custom component architecture',
        'Responsive layouts for mobile and desktop',
        'Clean, accessible typography standards',
      ],
    },
    {
      step: '03',
      number: '03',
      title: 'Lead System & Backend Integration',
      description:
        'We integrate intake forms with database storage, deterministic scoring models, and transactional notification services.',
      deliverable: 'Connected database persistence, admin management interface, and email notifications.',
      deliverables: [
        'Multi-step intake workflow with validation',
        'Deterministic lead scoring algorithm',
        'Admin management views and notification routing',
      ],
    },
    {
      step: '04',
      number: '04',
      title: 'Verification & Deployment',
      description:
        'We perform cross-browser testing, code audits, and secure environment configuration before deploying to edge infrastructure.',
      deliverable: 'Production deployment, verified DNS records, and system documentation.',
      deliverables: [
        'Cross-device testing and code review',
        'Edge deployment configuration',
        'System documentation and operational guidance',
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
        'Kelvyra is headquartered in Lucknow, Uttar Pradesh, India. We work remotely with businesses across India and internationally. Communication is conducted through structured channels including email, scheduled video conferences, and asynchronous project boards, with inquiries acknowledged within 24 business hours.',
      category: 'working-model',
    },
    {
      question: 'What is the focus of Kelvyra’s web engineering?',
      answer:
        'We build high-converting websites and AI-powered lead generation systems. Our focus is on pairing fast, custom Next.js frontends with structured lead capture, qualification scoring, and automated notification workflows so that inbound traffic has a direct path to becoming qualified inquiries.',
      category: 'strategy',
    },
    {
      question: 'How does your lead scoring system work?',
      answer:
        'We employ a deterministic scoring algorithm (0 to 100) that evaluates explicit project parameters provided in the intake form: service vertical alignment, project scope clarity, budget fit, timeline feasibility, and requirement detail. This provides sales teams with consistent, objective prioritization.',
      category: 'lead-systems',
    },
    {
      question: 'What technologies are used in your builds?',
      answer:
        'Our core stack consists of Next.js (App Router), React, TypeScript, and Tailwind CSS on the frontend, with Supabase (PostgreSQL) for persistence, and Node.js or Python for backend workflows. We write custom code rather than relying on bloated visual page builders.',
      category: 'technical',
    },
    {
      question: 'What is the typical project delivery timeline?',
      answer:
        'Timelines vary according to project scope. Standard conversion-focused websites typically require 2 to 4 weeks, while custom web applications and full lead qualification pipelines generally require 4 to 8 weeks depending on requirements and integrations.',
      category: 'timeline',
    },
    {
      question: 'Do you offer ongoing technical maintenance?',
      answer:
        'Yes. We provide ongoing technical support agreements covering regular dependency updates, security reviews, database maintenance, and incremental feature enhancements.',
      category: 'support',
    },
  ] as FaqItem[],
  get faqs() {
    return this.faq;
  },
};
