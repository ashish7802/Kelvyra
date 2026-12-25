import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { createAdminClient } from '@/lib/supabase/admin';
import { isResendConfigured } from '@/lib/email';
import AdminDashboard from '@/components/AdminDashboard';
import { getPortfolioProjects } from '@/actions/portfolio';
import { getBlogPosts } from '@/actions/blog';
import { getMockLeads, getMockActivities, getMockNotes } from '@/lib/storage/mock-leads';
import type { CrmClient, CrmProject } from '@/actions/crm';
import type {
  ActivityItem,
  AgencySettingsItem,
  CommunicationItem,
  EmailTemplateItem,
  ExpenseItem,
  InvoiceItem,
  LeadItem,
  NoteItem,
  NotificationItem,
  SystemHealth,
  TaskItem,
  TeamMemberItem,
} from '@/components/admin/types';

export const revalidate = 0;

const DEFAULT_SETTINGS: AgencySettingsItem = {
  id: 'default',
  company_name: 'Kelvyra',
  contact_email: 'contact@kelvyra.in',
  website_url: 'https://www.kelvyra.in',
  address: 'Lucknow, Uttar Pradesh, India',
  currency: 'INR',
  tax_rate: 18,
  invoice_prefix: 'KLV',
  notification_prefs: {
    new_leads: true,
    overdue_tasks: true,
    invoice_updates: true,
  },
};

export default async function AdminPage() {
  const isConfigured = isSupabaseConfigured();
  let adminEmail = process.env.ADMIN_EMAIL || 'ashish@kelvyra.in';
  let adminRole = 'owner';

  if (isConfigured) {
    const supabase = await createClient();
    if (!supabase) redirect('/admin/login');

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user || !user.email) redirect('/admin/login');

    const allowedAdmin = (process.env.ADMIN_EMAIL || 'ashish@kelvyra.in').toLowerCase();
    const isOwnerEmail = user.email.toLowerCase() === allowedAdmin;

    if (!isOwnerEmail) {
      const { data: profile } = await supabase
        .from('admin_profiles')
        .select('role, is_active')
        .eq('id', user.id)
        .maybeSingle();

      if (!profile || !profile.is_active || !['owner', 'admin', 'manager'].includes(profile.role)) {
        redirect('/admin/login?error=unauthorized_email');
      }
      adminRole = profile.role;
    }

    adminEmail = user.email;
  }

  let leads: LeadItem[] = [];
  let activities: ActivityItem[] = [];
  let notes: NoteItem[] = [];
  let clients: CrmClient[] = [];
  let crmProjects: CrmProject[] = [];
  let tasks: TaskItem[] = [];
  let invoices: InvoiceItem[] = [];
  let expenses: ExpenseItem[] = [];
  let notifications: NotificationItem[] = [];
  let communications: CommunicationItem[] = [];
  let emailTemplates: EmailTemplateItem[] = [];
  let teamMembers: TeamMemberItem[] = [];
  let settings: AgencySettingsItem = DEFAULT_SETTINGS;
  let serviceRoleMissing = false;
  let migrationNeeded = false;

  const [projects, blogPosts] = await Promise.all([
    getPortfolioProjects(),
    getBlogPosts(true),
  ]);

  if (isConfigured) {
    const adminClient = createAdminClient();
    if (!adminClient) {
      serviceRoleMissing = true;
    } else {
      const results = await Promise.allSettled([
        adminClient.from('leads').select('*').order('created_at', { ascending: false }),
        adminClient.from('lead_activities').select('*').order('created_at', { ascending: false }).limit(150),
        adminClient.from('lead_notes').select('*').order('created_at', { ascending: false }),
        adminClient.from('clients').select('*').order('created_at', { ascending: false }),
        adminClient.from('client_projects').select('*').order('created_at', { ascending: false }),
        adminClient.from('tasks').select('*').order('created_at', { ascending: false }),
        adminClient.from('invoices').select('*').order('created_at', { ascending: false }),
        adminClient.from('expenses').select('*').order('expense_date', { ascending: false }),
        adminClient.from('notifications').select('*').order('created_at', { ascending: false }).limit(50),
        adminClient.from('communications').select('*').order('created_at', { ascending: false }).limit(100),
        adminClient.from('email_templates').select('*').order('created_at', { ascending: false }),
        adminClient.from('admin_profiles').select('id, email, full_name, role, is_active, created_at').order('created_at', { ascending: true }),
        adminClient.from('agency_settings').select('*').eq('id', 'default').maybeSingle(),
      ]);

      const extract = (idx: number) => {
        const r = results[idx];
        if (r.status === 'fulfilled') {
          if (r.value.error?.code === '42P01' || r.value.error?.code === 'PGRST205') {
            migrationNeeded = true;
            return null;
          }
          return r.value.data;
        }
        return null;
      };

      leads = (extract(0) as LeadItem[]) || [];
      activities = (extract(1) as ActivityItem[]) || [];
      notes = (extract(2) as NoteItem[]) || [];
      clients = (extract(3) as CrmClient[]) || [];
      crmProjects = (extract(4) as CrmProject[]) || [];
      tasks = (extract(5) as TaskItem[]) || [];
      invoices = (extract(6) as InvoiceItem[]) || [];
      expenses = (extract(7) as ExpenseItem[]) || [];
      notifications = (extract(8) as NotificationItem[]) || [];
      communications = (extract(9) as CommunicationItem[]) || [];
      emailTemplates = (extract(10) as EmailTemplateItem[]) || [];
      teamMembers = (extract(11) as TeamMemberItem[]) || [];
      const fetchedSettings = extract(12) as AgencySettingsItem | null;
      if (fetchedSettings) settings = fetchedSettings;
    }
  } else {
    leads = getMockLeads() as LeadItem[];
    activities = getMockActivities() as ActivityItem[];
    notes = getMockNotes() as NoteItem[];
  }

  const systemHealth: SystemHealth = {
    supabaseConfigured: isConfigured,
    serviceRoleConfigured: Boolean(
      process.env.SUPABASE_SERVICE_ROLE_KEY &&
        process.env.SUPABASE_SERVICE_ROLE_KEY.trim() !== '' &&
        !process.env.SUPABASE_SERVICE_ROLE_KEY.includes('placeholder')
    ),
    resendConfigured: isResendConfigured(),
    geminiConfigured: Boolean(
      process.env.GEMINI_API_KEY && process.env.GEMINI_API_KEY.trim() !== ''
    ),
    adminEmail: process.env.ADMIN_EMAIL || 'ashish@kelvyra.in',
    siteUrl: process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kelvyra.in',
  };

  return (
    <AdminDashboard
      initialLeads={leads}
      initialProjects={projects}
      initialBlogPosts={blogPosts}
      initialClients={clients}
      initialCrmProjects={crmProjects}
      initialTasks={tasks}
      initialInvoices={invoices}
      initialExpenses={expenses}
      initialNotifications={notifications}
      initialCommunications={communications}
      initialTemplates={emailTemplates}
      initialTeam={teamMembers}
      initialSettings={settings}
      systemHealth={systemHealth}
      adminEmail={adminEmail}
      adminRole={adminRole}
      isDemoMode={!isConfigured}
      serviceRoleMissing={serviceRoleMissing}
      migrationNeeded={migrationNeeded}
      initialActivities={activities}
      initialNotes={notes}
    />
  );
}
