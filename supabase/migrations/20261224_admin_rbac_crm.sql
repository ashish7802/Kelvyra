-- ==============================================================================
-- KELVYRA ADMIN RBAC, CLIENTS & PROJECTS MIGRATION
-- Target: Supabase (PostgreSQL 15+)
-- Safe to run multiple times (idempotent).
-- ==============================================================================

CREATE EXTENSION IF NOT EXISTS "pgcrypto";

-- 1. Role-Based Admin Profiles Table
CREATE TABLE IF NOT EXISTS public.admin_profiles (
    id UUID PRIMARY KEY REFERENCES auth.users(id) ON DELETE CASCADE,
    email TEXT UNIQUE NOT NULL,
    full_name TEXT NOT NULL DEFAULT 'Kelvyra Admin',
    role TEXT NOT NULL DEFAULT 'viewer' CHECK (role IN ('owner', 'admin', 'manager', 'viewer')),
    is_active BOOLEAN NOT NULL DEFAULT true,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 2. Clients Table
CREATE TABLE IF NOT EXISTS public.clients (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    full_name TEXT NOT NULL,
    email TEXT NOT NULL,
    phone TEXT,
    company_name TEXT,
    website_url TEXT,
    status TEXT NOT NULL DEFAULT 'active' CHECK (status IN ('active', 'paused', 'completed', 'archived')),
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Client Projects Table
CREATE TABLE IF NOT EXISTS public.client_projects (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'web-development' CHECK (category IN ('web-development', 'lead-generation', 'data-research', 'maintenance', 'custom')),
    status TEXT NOT NULL DEFAULT 'planned' CHECK (status IN ('planned', 'in_progress', 'review', 'completed', 'on_hold')),
    budget TEXT,
    deadline DATE,
    progress INTEGER NOT NULL DEFAULT 0 CHECK (progress >= 0 AND progress <= 100),
    summary TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Indexes
CREATE INDEX IF NOT EXISTS idx_clients_status ON public.clients(status);
CREATE INDEX IF NOT EXISTS idx_clients_email ON public.clients(email);
CREATE INDEX IF NOT EXISTS idx_client_projects_status ON public.client_projects(status);
CREATE INDEX IF NOT EXISTS idx_client_projects_client_id ON public.client_projects(client_id);

-- 5. Updated-at triggers
DROP TRIGGER IF EXISTS set_admin_profiles_updated_at ON public.admin_profiles;
CREATE TRIGGER set_admin_profiles_updated_at
    BEFORE UPDATE ON public.admin_profiles
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_clients_updated_at ON public.clients;
CREATE TRIGGER set_clients_updated_at
    BEFORE UPDATE ON public.clients
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_client_projects_updated_at ON public.client_projects;
CREATE TRIGGER set_client_projects_updated_at
    BEFORE UPDATE ON public.client_projects
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 6. Strict RBAC Helper Function
CREATE OR REPLACE FUNCTION public.is_kelvyra_admin()
RETURNS BOOLEAN
LANGUAGE sql
STABLE
SECURITY DEFINER
SET search_path = public
AS $$
  SELECT EXISTS (
    SELECT 1
    FROM public.admin_profiles
    WHERE id = auth.uid()
      AND is_active = true
      AND role IN ('owner', 'admin', 'manager')
  );
$$;

-- 7. Enable RLS on all CRM & Admin tables
ALTER TABLE public.admin_profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.clients ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.client_projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.leads ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_activities ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.lead_notes ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.portfolio_projects ENABLE ROW LEVEL SECURITY;

-- 8. Replace insecure USING (true) policies with strict RBAC
DROP POLICY IF EXISTS "Allow authenticated admin full access on leads" ON public.leads;
DROP POLICY IF EXISTS "Strict RBAC admin access on leads" ON public.leads;
CREATE POLICY "Strict RBAC admin access on leads"
    ON public.leads FOR ALL TO authenticated
    USING (public.is_kelvyra_admin())
    WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Allow authenticated admin full access on activities" ON public.lead_activities;
DROP POLICY IF EXISTS "Strict RBAC admin access on lead_activities" ON public.lead_activities;
CREATE POLICY "Strict RBAC admin access on lead_activities"
    ON public.lead_activities FOR ALL TO authenticated
    USING (public.is_kelvyra_admin())
    WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Allow authenticated admin full access on notes" ON public.lead_notes;
DROP POLICY IF EXISTS "Strict RBAC admin access on lead_notes" ON public.lead_notes;
CREATE POLICY "Strict RBAC admin access on lead_notes"
    ON public.lead_notes FOR ALL TO authenticated
    USING (public.is_kelvyra_admin())
    WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin access on clients" ON public.clients;
CREATE POLICY "Strict RBAC admin access on clients"
    ON public.clients FOR ALL TO authenticated
    USING (public.is_kelvyra_admin())
    WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin access on client_projects" ON public.client_projects;
CREATE POLICY "Strict RBAC admin access on client_projects"
    ON public.client_projects FOR ALL TO authenticated
    USING (public.is_kelvyra_admin())
    WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin read own profile" ON public.admin_profiles;
CREATE POLICY "Strict RBAC admin read own profile"
    ON public.admin_profiles FOR SELECT TO authenticated
    USING (auth.uid() = id OR public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC owner manage admin_profiles" ON public.admin_profiles;
CREATE POLICY "Strict RBAC owner manage admin_profiles"
    ON public.admin_profiles FOR ALL TO authenticated
    USING (
      EXISTS (
        SELECT 1 FROM public.admin_profiles
        WHERE id = auth.uid() AND is_active = true AND role = 'owner'
      )
    )
    WITH CHECK (
      EXISTS (
        SELECT 1 FROM public.admin_profiles
        WHERE id = auth.uid() AND is_active = true AND role = 'owner'
      )
    );

-- Portfolio Projects: public read published, strict admin write
DROP POLICY IF EXISTS "Strict RBAC admin write on portfolio_projects" ON public.portfolio_projects;
CREATE POLICY "Strict RBAC admin write on portfolio_projects"
    ON public.portfolio_projects FOR ALL TO authenticated
    USING (public.is_kelvyra_admin())
    WITH CHECK (public.is_kelvyra_admin());

-- 9. Seed owner role automatically if ashish@kelvyra.in already exists in auth.users
INSERT INTO public.admin_profiles (id, email, full_name, role, is_active)
SELECT id, email, 'Ashish Yadav', 'owner', true
FROM auth.users
WHERE lower(email) = 'ashish@kelvyra.in'
ON CONFLICT (id) DO UPDATE
SET role = 'owner', is_active = true;
