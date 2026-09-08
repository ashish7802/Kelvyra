import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { createAdminClient } from '@/lib/supabase/admin';
import AdminDashboard from '@/components/AdminDashboard';
import { getPortfolioProjects } from '@/actions/portfolio';
import { getMockLeads, getMockActivities, getMockNotes } from '@/lib/storage/mock-leads';

export const revalidate = 0; // Fresh telemetry on every request

export default async function AdminPage() {
  const isConfigured = isSupabaseConfigured();

  // 1. If Supabase is configured, verify real authentication
  let adminEmail = process.env.ADMIN_EMAIL || 'kelvyra@outlook.com';

  if (isConfigured) {
    const supabase = await createClient();
    if (!supabase) {
      redirect('/auth/login');
    }

    const {
      data: { user },
      error: authError,
    } = await supabase.auth.getUser();

    if (authError || !user) {
      redirect('/auth/login');
    }

    // Role / Admin Email verification
    const allowedAdmin = (process.env.ADMIN_EMAIL || 'kelvyra@outlook.com').toLowerCase();
    if (user.email && user.email.toLowerCase() !== allowedAdmin) {
      redirect('/?unauthorized=admin_required');
    }

    adminEmail = user.email || adminEmail;
  }

  // 2. Fetch leads, activities, and portfolio projects
  let leads: any[] = [];
  let activities: any[] = [];
  let notes: any[] = [];
  const projects = await getPortfolioProjects();

  if (isConfigured) {
    const adminClient = createAdminClient();
    if (adminClient) {
      try {
        const { data: dbLeads } = await adminClient
          .from('leads')
          .select('*')
          .order('created_at', { ascending: false });
        if (dbLeads) leads = dbLeads;

        const { data: dbActivities } = await adminClient
          .from('lead_activities')
          .select('*')
          .order('created_at', { ascending: false })
          .limit(100);
        if (dbActivities) activities = dbActivities;

        const { data: dbNotes } = await adminClient
          .from('lead_notes')
          .select('*')
          .order('created_at', { ascending: false });
        if (dbNotes) notes = dbNotes;
      } catch (err) {
        console.error('Error fetching admin data from Supabase:', err);
      }
    }
  } else {
    // Dynamic interactive fallback data from local memory store
    leads = getMockLeads();
    activities = getMockActivities();
    notes = getMockNotes();
  }

  return (
    <AdminDashboard
      initialLeads={leads}
      initialProjects={projects}
      adminEmail={adminEmail}
      isDemoMode={!isConfigured}
      initialActivities={activities}
      initialNotes={notes}
    />
  );
}
