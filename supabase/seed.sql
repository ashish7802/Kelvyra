-- ==========================================================
-- KELVYRA VERIFIED INITIAL SEED DATA
-- Only verified, honest company assets (no fake metrics/quotes)
-- ==========================================================

INSERT INTO portfolio_projects (
  slug,
  title,
  summary,
  challenge,
  solution,
  deliverables,
  technologies,
  featured,
  published,
  sort_order
) VALUES
(
  'ai-lead-intelligence-dashboard',
  'AI Lead Intelligence Dashboard',
  'An operational lead qualification and scoring hub built to process high-intent client inquiries in real time.',
  'Service businesses lose valuable opportunities when inbound inquiries arrive without structured qualification or prioritization.',
  'Architected a full-stack intake engine that scores submissions against budget, timeline, and project scope, generating automated summaries for rapid sales triage.',
  ARRAY['Multi-step prospect intake workflow', 'Deterministic scoring engine (0-100 rating)', 'Admin lead management board with status pipeline', 'Transactional notification alerts via Resend'],
  ARRAY['Next.js 16', 'TypeScript', 'Supabase PostgreSQL', 'Resend', 'Tailwind CSS'],
  true,
  true,
  1
),
(
  'kanan-dental',
  'Kanan Dental Practice Platform',
  'A clean, accessible web platform and appointment inquiry workflow for a modern clinical practice.',
  'Patients frequently abandoned mobile booking requests due to slow page loads and confusing clinic navigation.',
  'Engineered a mobile-first, high-contrast web presence with direct procedure guides and a streamlined appointment enquiry workflow.',
  ARRAY['Mobile-first responsive clinic website', 'Specialized procedure information pages', 'Direct appointment request form with field validation', 'Local SEO and structured schema implementation'],
  ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Supabase'],
  true,
  true,
  2
),
(
  'custom-business-website',
  'Enterprise B2B Business Website',
  'A high-performance corporate platform designed to establish commercial credibility and capture enterprise project leads.',
  'A legacy CMS website suffered from slow load times, high bounce rates, and poor mobile readability.',
  'Rebuilt the entire digital presence on Next.js App Router with bespoke component architecture, editorial typography, and structured service showcases.',
  ARRAY['Bespoke Next.js corporate frontend', 'Sub-second page rendering and perfect Core Web Vitals', 'Dynamic services and capabilities architecture', 'Integrated lead routing workflow'],
  ARRAY['React', 'Next.js', 'TypeScript', 'PostgreSQL', 'Tailwind CSS'],
  true,
  true,
  3
),
(
  'portfolio-website',
  'Creative Studio Portfolio Platform',
  'A typography-driven digital portfolio engineered to showcase case studies with restrained motion and crisp details.',
  'Presenting rich technical work without heavy third-party animation libraries slowing down initial page loads.',
  'Implemented lightweight, CSS-powered responsive grids and refined typography with accessible dialog modals.',
  ARRAY['Case study showcase architecture', 'Responsive media grids with zero layout shift', 'Fast project inquiry integration', 'Full keyboard accessibility and dark/light contrast'],
  ARRAY['Next.js', 'TypeScript', 'Tailwind CSS', 'Framer Motion'],
  false,
  true,
  4
)
ON CONFLICT (slug) DO UPDATE SET
  title = EXCLUDED.title,
  summary = EXCLUDED.summary,
  challenge = EXCLUDED.challenge,
  solution = EXCLUDED.solution,
  deliverables = EXCLUDED.deliverables,
  technologies = EXCLUDED.technologies,
  featured = EXCLUDED.featured,
  published = EXCLUDED.published,
  sort_order = EXCLUDED.sort_order;
