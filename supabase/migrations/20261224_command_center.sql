-- ==============================================================================
-- KELVYRA COMMAND CENTER — ADDITIVE MIGRATION (SAFE & IDEMPOTENT)
-- Extends existing Supabase schema: leads, clients, client_projects, admin_profiles
-- Adds: tasks, invoices, expenses, notifications, communications,
--       email_templates, agency_settings
-- ==============================================================================

-- 1. Safely add optional CRM columns to existing leads table
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS location TEXT;
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS assigned_to TEXT;
ALTER TABLE public.leads ADD COLUMN IF NOT EXISTS last_contacted_at TIMESTAMPTZ;

-- 2. Tasks & Follow-ups
CREATE TABLE IF NOT EXISTS public.tasks (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    description TEXT,
    status TEXT NOT NULL DEFAULT 'todo' CHECK (status IN ('todo', 'in_progress', 'done', 'cancelled')),
    priority TEXT NOT NULL DEFAULT 'medium' CHECK (priority IN ('urgent', 'high', 'medium', 'low')),
    due_date DATE,
    assigned_to TEXT,
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    project_id UUID REFERENCES public.client_projects(id) ON DELETE SET NULL,
    created_by TEXT NOT NULL DEFAULT 'ashish@kelvyra.in',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 3. Invoices (Finance)
CREATE TABLE IF NOT EXISTS public.invoices (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    invoice_number TEXT UNIQUE NOT NULL,
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    project_id UUID REFERENCES public.client_projects(id) ON DELETE SET NULL,
    title TEXT NOT NULL,
    line_items JSONB NOT NULL DEFAULT '[]'::jsonb,
    subtotal NUMERIC(12, 2) NOT NULL DEFAULT 0,
    tax_rate NUMERIC(5, 2) NOT NULL DEFAULT 0,
    total_amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'INR',
    status TEXT NOT NULL DEFAULT 'draft' CHECK (status IN ('draft', 'sent', 'paid', 'overdue', 'cancelled')),
    issue_date DATE NOT NULL DEFAULT CURRENT_DATE,
    due_date DATE,
    paid_at TIMESTAMPTZ,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 4. Expenses (Finance)
CREATE TABLE IF NOT EXISTS public.expenses (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'software',
    amount NUMERIC(12, 2) NOT NULL DEFAULT 0,
    currency TEXT NOT NULL DEFAULT 'INR',
    expense_date DATE NOT NULL DEFAULT CURRENT_DATE,
    vendor TEXT,
    notes TEXT,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 5. Notifications Center
CREATE TABLE IF NOT EXISTS public.notifications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    title TEXT NOT NULL,
    body TEXT,
    type TEXT NOT NULL DEFAULT 'info' CHECK (type IN ('lead', 'client', 'project', 'task', 'invoice', 'security', 'info')),
    is_read BOOLEAN NOT NULL DEFAULT false,
    link_tab TEXT DEFAULT 'overview',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 6. Communications Log
CREATE TABLE IF NOT EXISTS public.communications (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    lead_id UUID REFERENCES public.leads(id) ON DELETE SET NULL,
    client_id UUID REFERENCES public.clients(id) ON DELETE SET NULL,
    channel TEXT NOT NULL DEFAULT 'email' CHECK (channel IN ('email', 'phone', 'meeting', 'note')),
    direction TEXT NOT NULL DEFAULT 'outbound' CHECK (direction IN ('inbound', 'outbound', 'internal')),
    subject TEXT,
    body TEXT NOT NULL,
    status TEXT NOT NULL DEFAULT 'logged',
    sent_by TEXT NOT NULL DEFAULT 'ashish@kelvyra.in',
    created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 7. Email Templates
CREATE TABLE IF NOT EXISTS public.email_templates (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    name TEXT NOT NULL,
    category TEXT NOT NULL DEFAULT 'follow-up',
    subject TEXT NOT NULL,
    body TEXT NOT NULL,
    created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

-- 8. Agency Settings (single row id='default')
CREATE TABLE IF NOT EXISTS public.agency_settings (
    id TEXT PRIMARY KEY DEFAULT 'default',
    company_name TEXT NOT NULL DEFAULT 'Kelvyra',
    contact_email TEXT NOT NULL DEFAULT 'contact@kelvyra.in',
    website_url TEXT NOT NULL DEFAULT 'https://www.kelvyra.in',
    address TEXT NOT NULL DEFAULT 'Lucknow, Uttar Pradesh, India',
    currency TEXT NOT NULL DEFAULT 'INR',
    tax_rate NUMERIC(5, 2) NOT NULL DEFAULT 18,
    invoice_prefix TEXT NOT NULL DEFAULT 'KLV',
    notification_prefs JSONB NOT NULL DEFAULT '{"new_leads":true,"overdue_tasks":true,"invoice_updates":true}'::jsonb,
    updated_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

INSERT INTO public.agency_settings (id) VALUES ('default') ON CONFLICT (id) DO NOTHING;

-- 9. Performance Indexes
CREATE INDEX IF NOT EXISTS idx_tasks_status ON public.tasks(status);
CREATE INDEX IF NOT EXISTS idx_tasks_due_date ON public.tasks(due_date);
CREATE INDEX IF NOT EXISTS idx_invoices_status ON public.invoices(status);
CREATE INDEX IF NOT EXISTS idx_invoices_client_id ON public.invoices(client_id);
CREATE INDEX IF NOT EXISTS idx_expenses_date ON public.expenses(expense_date DESC);
CREATE INDEX IF NOT EXISTS idx_notifications_read ON public.notifications(is_read, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_communications_created ON public.communications(created_at DESC);

-- 10. Updated-at triggers
DROP TRIGGER IF EXISTS set_tasks_updated_at ON public.tasks;
CREATE TRIGGER set_tasks_updated_at BEFORE UPDATE ON public.tasks
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_invoices_updated_at ON public.invoices;
CREATE TRIGGER set_invoices_updated_at BEFORE UPDATE ON public.invoices
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_expenses_updated_at ON public.expenses;
CREATE TRIGGER set_expenses_updated_at BEFORE UPDATE ON public.expenses
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_email_templates_updated_at ON public.email_templates;
CREATE TRIGGER set_email_templates_updated_at BEFORE UPDATE ON public.email_templates
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

DROP TRIGGER IF EXISTS set_agency_settings_updated_at ON public.agency_settings;
CREATE TRIGGER set_agency_settings_updated_at BEFORE UPDATE ON public.agency_settings
    FOR EACH ROW EXECUTE FUNCTION update_updated_at_column();

-- 11. Strict RLS using public.is_kelvyra_admin()
ALTER TABLE public.tasks ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.invoices ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.expenses ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.notifications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.communications ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.email_templates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.agency_settings ENABLE ROW LEVEL SECURITY;

DROP POLICY IF EXISTS "Strict RBAC admin access on tasks" ON public.tasks;
CREATE POLICY "Strict RBAC admin access on tasks" ON public.tasks
    FOR ALL TO authenticated USING (public.is_kelvyra_admin()) WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin access on invoices" ON public.invoices;
CREATE POLICY "Strict RBAC admin access on invoices" ON public.invoices
    FOR ALL TO authenticated USING (public.is_kelvyra_admin()) WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin access on expenses" ON public.expenses;
CREATE POLICY "Strict RBAC admin access on expenses" ON public.expenses
    FOR ALL TO authenticated USING (public.is_kelvyra_admin()) WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin access on notifications" ON public.notifications;
CREATE POLICY "Strict RBAC admin access on notifications" ON public.notifications
    FOR ALL TO authenticated USING (public.is_kelvyra_admin()) WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin access on communications" ON public.communications;
CREATE POLICY "Strict RBAC admin access on communications" ON public.communications
    FOR ALL TO authenticated USING (public.is_kelvyra_admin()) WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin access on email_templates" ON public.email_templates;
CREATE POLICY "Strict RBAC admin access on email_templates" ON public.email_templates
    FOR ALL TO authenticated USING (public.is_kelvyra_admin()) WITH CHECK (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC admin read agency_settings" ON public.agency_settings;
CREATE POLICY "Strict RBAC admin read agency_settings" ON public.agency_settings
    FOR SELECT TO authenticated USING (public.is_kelvyra_admin());

DROP POLICY IF EXISTS "Strict RBAC owner write agency_settings" ON public.agency_settings;
CREATE POLICY "Strict RBAC owner write agency_settings" ON public.agency_settings
    FOR ALL TO authenticated
    USING (EXISTS (SELECT 1 FROM public.admin_profiles WHERE id = auth.uid() AND is_active = true AND role = 'owner'))
    WITH CHECK (EXISTS (SELECT 1 FROM public.admin_profiles WHERE id = auth.uid() AND is_active = true AND role = 'owner'));
