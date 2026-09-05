import React from 'react';
import { redirect } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { createAdminClient } from '@/lib/supabase/admin';
import AdminDashboard from '@/components/AdminDashboard';
import { getPortfolioProjects } from '@/actions/portfolio';

export const revalidate = 0; // Fresh telemetry on every request

export default async function AdminPage() {
  const isConfigured = isSupabaseConfigured();

  // 1. Critical Production Guard: Disable admin dashboard in production when Supabase/Auth is unavailable
  if (!isConfigured) {
    if (process.env.NODE_ENV === 'production') {
      return (
        <div className="min-h-screen bg-[#070A11] flex items-center justify-center p-6 text-center">
          <div className="max-w-md bg-[#0D1322] border border-[#1E293B] rounded-2xl p-8 shadow-2xl">
            <div className="w-12 h-12 rounded-xl bg-red-500/10 border border-red-500/20 text-red-400 flex items-center justify-center mx-auto mb-4 font-mono font-bold text-xl">
              !
            </div>
            <h1 className="text-xl font-bold text-white mb-2">Production Admin Console Disabled</h1>
            <p className="text-xs text-[#94A3B8] leading-relaxed mb-6">
              Database authentication and persistence are unconfigured in this production environment.
              Administrative access is strictly locked until Supabase configuration is supplied.
            </p>
            <div className="bg-[#111827] p-3 rounded-lg border border-[#1F2937] text-[11px] font-mono text-[#64748B] text-left">
              Status: 503 Service Unavailable &bull; Requires Supabase Environment Variables
            </div>
          </div>
        </div>
      );
    }
  }

  // 2. If Supabase is configured, verify real authentication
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

  // 3. Fetch leads, activities, and portfolio projects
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
    // Development-only preview data (NEVER used in production)
    leads = [
      {
        id: 'lead-dev-demo-1',
        full_name: 'Sample Inbound Lead',
        email: 'sample@example.com',
        company_name: 'Example Enterprise',
        website_url: 'https://example.com',
        service_interests: ['Custom Web Applications & Dashboards'],
        budget_range: '$3,000 - $6,000 (₹2.5L - ₹5L)',
        timeline: '1 - 2 Months',
        project_description:
          'Sample development inquiry: exploring migration to modern Next.js and custom dashboard workflows.',
        business_challenge: 'Manual operational processes requiring unified data tables.',
        status: 'new',
        score: 75,
        priority: 'high',
        scoring_reasons: [
          'Budget alignment ($3k - $6k)',
          'Clear 1-2 month timeline',
          'Standard detail level',
        ],
        ai_summary:
          'Preliminary project scope assessment for custom operational dashboard.',
        created_at: new Date(Date.now() - 3600000 * 3).toISOString(),
      },
    ];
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
