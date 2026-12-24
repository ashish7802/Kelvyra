import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { createAdminClient } from '@/lib/supabase/admin';
import AdminDashboard from '@/components/AdminDashboard';
import { getPortfolioProjects } from '@/actions/portfolio';
import { getMockLeads, getMockActivities, getMockNotes } from '@/lib/storage/mock-leads';
import type { CrmClient, CrmProject } from '@/actions/crm';

export const revalidate = 0;

export default async function AdminPage() {
  const isConfigured = isSupabaseConfigured();
  let adminEmail = process.env.ADMIN_EMAIL || 'ashish@kelvyra.in';
  let adminRole = 'owner';

  if (isConfigured) {
    const supabase = await createClient();
    if (!supabase) {
      redirect('/admin/login');
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user || !user.email) {
      redirect('/admin/login');
    }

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

  let leads: any[] = [];
  let activities: any[] = [];
  let notes: any[] = [];
  let clients: CrmClient[] = [];
  let crmProjects: CrmProject[] = [];
  let serviceRoleMissing = false;
  const projects = await getPortfolioProjects();

  if (isConfigured) {
    const adminClient = createAdminClient();
    if (!adminClient) {
      serviceRoleMissing = true;
    } else {
      try {
        const [dbLeads, dbActivities, dbNotes, dbClients, dbProjects] = await Promise.all([
          adminClient.from('leads').select('*').order('created_at', { ascending: false }),
          adminClient
            .from('lead_activities')
            .select('*')
            .order('created_at', { ascending: false })
            .limit(100),
          adminClient.from('lead_notes').select('*').order('created_at', { ascending: false }),
          adminClient.from('clients').select('*').order('created_at', { ascending: false }),
          adminClient
            .from('client_projects')
            .select('*')
            .order('created_at', { ascending: false }),
        ]);

        if (dbLeads.data) leads = dbLeads.data;
        if (dbActivities.data) activities = dbActivities.data;
        if (dbNotes.data) notes = dbNotes.data;
        if (dbClients.data) clients = dbClients.data as CrmClient[];
        if (dbProjects.data) crmProjects = dbProjects.data as CrmProject[];
      } catch (err) {
        console.error('Error fetching admin data from Supabase:', err);
      }
    }
  } else {
    leads = getMockLeads();
    activities = getMockActivities();
    notes = getMockNotes();
  }

  return (
    <AdminDashboard
      initialLeads={leads}
      initialProjects={projects}
      initialClients={clients}
      initialCrmProjects={crmProjects}
      adminEmail={adminEmail}
      adminRole={adminRole}
      isDemoMode={!isConfigured}
      serviceRoleMissing={serviceRoleMissing}
      initialActivities={activities}
      initialNotes={notes}
    />
  );
}
