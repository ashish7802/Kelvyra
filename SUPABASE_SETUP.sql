-- ==============================================================================
-- KELVYRA DATABASE SCHEMA & INITIALIZATION SCRIPT
-- Target: Supabase (PostgreSQL 15+)
-- Description: Complete production schema for Lead Capture, Deterministic Scoring,
--              Activity Auditing, Notes, and Portfolio System.
-- ==============================================================================

-- 1. Enable Required Extensions
CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 2. Drop Existing Tables (if re-running full bootstrap)
-- DROP TABLE IF EXISTS lead_notes CASCADE;
-- DROP TABLE IF EXISTS lead_activities CASCADE;
-- DROP TABLE IF EXISTS leads CASCADE;
-- DROP TABLE IF EXISTS portfolio_projects CASCADE;

-- ==============================================================================
-- TABLE: leads
-- Primary repository for inbound prospect inquiries from Start a Project & Contact forms
-- ==============================================================================
CREATE TABLE IF NOT EXISTS leads (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    company_name TEXT,
    website_url TEXT,
    service_interests TEXT[] NOT NULL DEFAULT '{}',
    budget_range TEXT NOT NULL,
    timeline TEXT NOT NULL,
    business_challenge TEXT,
    project_description TEXT NOT NULL,
    referral_source TEXT,
    privacy_consent BOOLEAN NOT NULL DEFAULT true,
    status TEXT NOT NULL DEFAULT 'new' CHECK (status IN ('new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost', 'disqualified')),
    score INTEGER NOT NULL DEFAULT 50 CHECK (score >= 0 AND score <= 100),
    priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('urgent', 'high', 'medium', 'low')),
    scoring_reasons TEXT[] DEFAULT '{}',
    ai_summary TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ==============================================================================
-- TABLE: lead_activities
-- Audit trail tracking status transitions, inquiry events, notes, and notifications
-- ==============================================================================
CREATE TABLE IF NOT EXISTS lead_activities (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    activity_type TEXT NOT NULL CHECK (activity_type IN ('created', 'status_change', 'note_added', 'email_sent', 'score_updated', 'system')),
    description TEXT NOT NULL,
    metadata JSONB DEFAULT '{}'::jsonb,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ==============================================================================
-- TABLE: lead_notes
-- Internal commentary and meeting minutes entered by Kelvyra administrators
-- ==============================================================================
CREATE TABLE IF NOT EXISTS lead_notes (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID NOT NULL REFERENCES leads(id) ON DELETE CASCADE,
    note TEXT NOT NULL,
    created_by TEXT NOT NULL DEFAULT 'Admin',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ==============================================================================
-- TABLE: portfolio_projects
-- Curated technical concept projects and architecture demonstrations
-- ==============================================================================
CREATE TABLE IF NOT EXISTS portfolio_projects (
    id TEXT PRIMARY KEY,
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL,
    project_type TEXT NOT NULL DEFAULT 'Concept Project / Product Demo',
    summary TEXT NOT NULL,
    challenge TEXT NOT NULL,
    solution TEXT NOT NULL,
    deliverables TEXT[] NOT NULL DEFAULT '{}',
    technologies TEXT[] NOT NULL DEFAULT '{}',
    featured BOOLEAN NOT NULL DEFAULT false,
    published BOOLEAN NOT NULL DEFAULT true,
    live_url TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- ==============================================================================
-- INDEXES
-- Optimized for admin pipeline filtering, search, and sorting
-- ==============================================================================
CREATE INDEX IF NOT EXISTS idx_leads_created_at ON leads(created_at DESC);
CREATE INDEX IF NOT EXISTS idx_leads_status ON leads(status);
CREATE INDEX IF NOT EXISTS idx_leads_priority ON leads(priority);
CREATE INDEX IF NOT EXISTS idx_leads_email ON leads(email);
CREATE INDEX IF NOT EXISTS idx_lead_activities_lead_id ON lead_activities(lead_id);
CREATE INDEX IF NOT EXISTS idx_lead_notes_lead_id ON lead_notes(lead_id);
CREATE INDEX IF NOT EXISTS idx_portfolio_published ON portfolio_projects(published);

-- ==============================================================================
-- AUTOMATIC TIMESTAMP TRIGGER
-- Updates updated_at column on modification
-- ==============================================================================
CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = now();
    RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS set_leads_updated_at ON leads;
CREATE TRIGGER set_leads_updated_at
    BEFORE UPDATE ON leads
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_portfolio_updated_at ON portfolio_projects;
CREATE TRIGGER set_portfolio_updated_at
    BEFORE UPDATE ON portfolio_projects
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

-- ==============================================================================
-- ROW LEVEL SECURITY (RLS) POLICIES
-- ==============================================================================
ALTER TABLE leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE lead_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE portfolio_projects ENABLE ROW LEVEL SECURITY;

-- 1. Portfolio Projects: Public can read published projects
DROP POLICY IF EXISTS "Allow public read on published portfolio projects" ON portfolio_projects;
CREATE POLICY "Allow public read on published portfolio projects"
    ON portfolio_projects
    FOR SELECT
    USING (published = true);

-- 2. Authenticated Admin full access (restricted to owner email; run 20261224_admin_rbac_crm.sql for multi-admin RBAC)
DROP POLICY IF EXISTS "Allow authenticated admin full access on leads" ON leads;
CREATE POLICY "Allow authenticated admin full access on leads"
    ON leads
    FOR ALL
    TO authenticated
    USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in')
    WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in');

DROP POLICY IF EXISTS "Allow authenticated admin full access on activities" ON lead_activities;
CREATE POLICY "Allow authenticated admin full access on activities"
    ON lead_activities
    FOR ALL
    TO authenticated
    USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in')
    WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in');

DROP POLICY IF EXISTS "Allow authenticated admin full access on notes" ON lead_notes;
CREATE POLICY "Allow authenticated admin full access on notes"
    ON lead_notes
    FOR ALL
    TO authenticated
    USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in')
    WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in');

DROP POLICY IF EXISTS "Allow authenticated admin full access on portfolio" ON portfolio_projects;
CREATE POLICY "Allow authenticated admin full access on portfolio"
    ON portfolio_projects
    FOR ALL
    TO authenticated
    USING (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in')
    WITH CHECK (lower(coalesce(auth.jwt() ->> 'email', '')) = 'ashish@kelvyra.in');

-- NOTE ON SERVICE ROLE ACCESS:
-- Server actions in /actions/ use SUPABASE_SERVICE_ROLE_KEY to perform backend-only
-- operations (such as inserting incoming leads and writing audit logs). In Supabase,
-- the service_role key automatically bypasses RLS policies securely on the server.

-- ==============================================================================
-- INITIAL SEED DATA: Studio Concept Projects & Architecture Demos
-- ==============================================================================
INSERT INTO portfolio_projects (
    id, slug, title, category, project_type, summary, challenge, solution, deliverables, technologies, featured, published
) VALUES 
(
    'proj-ai-lead-system',
    'ai-lead-intelligence-dashboard',
    'AI Lead Intelligence Dashboard',
    'Internal Systems & Automation',
    'Concept Project / Product Demo',
    'An operational lead qualification and triage interface developed by Kelvyra to demonstrate real-time scoring, status pipelines, and AI briefings.',
    'Demonstrating how multi-attribute intake forms can be connected to real-time scoring algorithms without relying on third-party manual spreadsheets.',
    'Architected a full-stack demo featuring multi-step intake, deterministic 0-100 scoring, administrative pipeline boards, and sanitized CSV exports.',
    ARRAY['Multi-step prospect intake workflow', 'Deterministic scoring engine (0-100 rating)', 'Admin lead management board with status pipeline', 'Sanitized CSV export functionality'],
    ARRAY['Next.js', 'TypeScript', 'Supabase PostgreSQL', 'Resend', 'Tailwind CSS'],
    true,
    true
),
(
    'proj-kanan-dental',
    'kanan-dental',
    'Kanan Dental Practice Platform',
    'Healthcare & Clinical Web Demo',
    'Concept Project / Product Demo',
    'A healthcare web platform concept and patient inquiry workflow designed by Kelvyra to explore clinical accessibility and booking UX.',
    'Exploring how clinical practices can present treatments clearly while offering an accessible mobile inquiry flow.',
    'Built a high-contrast healthcare concept featuring clear treatment sections, direct appointment requests, and mobile-optimized typography.',
    ARRAY['Healthcare concept layout and navigation', 'Procedure guide template and information cards', 'Appointment inquiry form with validation', 'Semantic HTML structure and accessible color contrast'],
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS'],
    true,
    true
),
(
    'proj-custom-business',
    'custom-business-website',
    'Enterprise B2B Business Website',
    'Corporate Web Demo',
    'Concept Project / Product Demo',
    'A corporate web concept built to explore high-contrast typography, capabilities showcases, and institutional credibility design.',
    'Designing a corporate digital presence that communicates technical depth without visual clutter or generic stock imagery.',
    'Created a bespoke layout using disciplined neutral palettes, structured capability modules, and direct project inquiry pathways.',
    ARRAY['B2B corporate concept homepage and service layouts', 'Capabilities catalog with modular component structure', 'Integrated inquiry flow with structured fields', 'Responsive layout across mobile, tablet, and desktop'],
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS'],
    true,
    true
),
(
    'proj-portfolio-system',
    'portfolio-website',
    'Creative Studio Portfolio Platform',
    'Portfolio & Case Studies Demo',
    'Concept Project / Product Demo',
    'A studio portfolio architecture concept engineered to present technical builds with clean grid structures and restrained motion.',
    'Showcasing detailed technical projects with rapid page transitions and zero layout shifts.',
    'Implemented lightweight, CSS-driven responsive grids and clear modal inspection views for project attributes.',
    ARRAY['Portfolio showcase grid architecture', 'Responsive media cards and tag systems', 'Project modal inspection views', 'Clean typographic styling and dark theme palette'],
    ARRAY['Next.js', 'TypeScript', 'Tailwind CSS'],
    false,
    true
)
ON CONFLICT (id) DO UPDATE SET
    slug = EXCLUDED.slug,
    title = EXCLUDED.title,
    category = EXCLUDED.category,
    project_type = EXCLUDED.project_type,
    summary = EXCLUDED.summary,
    challenge = EXCLUDED.challenge,
    solution = EXCLUDED.solution,
    deliverables = EXCLUDED.deliverables,
    technologies = EXCLUDED.technologies,
    featured = EXCLUDED.featured,
    published = EXCLUDED.published;


-- ==============================================================================
-- TABLE: blog
-- CMS table for SEO/AEO blog articles managed via /admin -> Blog
-- ==============================================================================
CREATE TABLE IF NOT EXISTS blog (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    slug TEXT UNIQUE NOT NULL,
    title TEXT NOT NULL,
    excerpt TEXT NOT NULL DEFAULT '',
    content TEXT NOT NULL DEFAULT '',
    category TEXT NOT NULL DEFAULT 'Web Development',
    author TEXT NOT NULL DEFAULT 'Ashish Yadav',
    reading_time_mins INTEGER NOT NULL DEFAULT 5 CHECK (reading_time_mins >= 1),
    featured BOOLEAN NOT NULL DEFAULT false,
    published BOOLEAN NOT NULL DEFAULT true,
    published_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_blog_published_at ON blog(published_at DESC);
CREATE INDEX IF NOT EXISTS idx_blog_slug ON blog(slug);

DROP TRIGGER IF EXISTS set_blog_updated_at ON blog;
CREATE TRIGGER set_blog_updated_at
    BEFORE UPDATE ON blog
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

ALTER TABLE blog ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Allow public read on published blog posts" ON blog;
CREATE POLICY "Allow public read on published blog posts"
    ON blog
    FOR SELECT
    USING (published = true);

DROP POLICY IF EXISTS "Allow authenticated admin full access on blog" ON blog;
CREATE POLICY "Allow authenticated admin full access on blog"
    ON blog
    FOR ALL
    TO authenticated
    USING (true)
    WITH CHECK (true);
