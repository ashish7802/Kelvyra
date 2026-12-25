'use server';

import { createClient } from '@/lib/supabase/server';
import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { LeadStatus } from '@/lib/supabase/types';
import { generateSanitizedCsv } from '@/lib/security/csv';
import {
  getMockLeads,
  updateMockLeadStatus,
  addMockLeadNote,
  getMockActivities,
  getMockNotes,
} from '@/lib/storage/mock-leads';

/**
 * Validates that the current caller is authenticated and authorized as an administrator.
 */
export async function verifyAdminSession(): Promise<{
  authorized: boolean;
  email?: string;
  role?: 'owner' | 'admin' | 'manager';
  error?: string;
}> {
  if (!isSupabaseConfigured()) {
    if (process.env.NODE_ENV === 'production') {
      return { authorized: false, error: 'Authentication service is not configured.' };
    }
    // In non-production local preview without Supabase, permit demo access
    return {
      authorized: true,
      email: process.env.ADMIN_EMAIL || 'ashish@kelvyra.in',
      role: 'owner',
    };
  }

  const supabase = await createClient();
  if (!supabase) {
    return { authorized: false, error: 'Supabase client unconfigured' };
  }

  const { data: { user }, error: authError } = await supabase.auth.getUser();
  if (authError || !user || !user.email) {
    return { authorized: false, error: 'Unauthorized: Please sign in as an administrator.' };
  }

  const configuredAdminEmail = (process.env.ADMIN_EMAIL || 'ashish@kelvyra.in').toLowerCase();
  if (user.email.toLowerCase() === configuredAdminEmail) {
    return { authorized: true, email: user.email, role: 'owner' };
  }

  // Fallback: check role-based admin_profiles table
  const { data: profile } = await supabase
    .from('admin_profiles')
    .select('role, is_active')
    .eq('id', user.id)
    .maybeSingle();

  if (profile && profile.is_active && ['owner', 'admin', 'manager'].includes(profile.role)) {
    return {
      authorized: true,
      email: user.email,
      role: profile.role as 'owner' | 'admin' | 'manager',
    };
  }

  return { authorized: false, error: 'Access restricted to authorized Kelvyra administrators.' };
}

/**
 * Fetches aggregated statistics for the admin dashboard.
 */
export async function getAdminDashboardStats() {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    throw new Error(auth.error || 'Unauthorized');
  }

  if (!isSupabaseConfigured()) {
    const leads = getMockLeads();
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

    const totalLeads = leads.length;
    const newLeads = leads.filter(l => l.status === 'new').length;
    const qualifiedLeads = leads.filter(l => l.status === 'qualified').length;
    const highPriorityLeads = leads.filter(l => l.priority === 'urgent' || l.priority === 'high').length;
    const wonLeads = leads.filter(l => l.status === 'won').length;
    const leadsThisMonth = leads.filter(l => l.created_at >= startOfMonth).length;

    return {
      isDemo: true,
      totalLeads,
      newLeads,
      qualifiedLeads,
      highPriorityLeads,
      wonLeads,
      leadsThisMonth,
      recentLeads: leads.slice(0, 5),
    };
  }

  const supabase = createAdminClient();
  if (!supabase) throw new Error('Supabase client unavailable');

  // Query all leads
  const { data: leads, error } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  if (error || !leads) {
    console.error('Error fetching leads stats:', error);
    return {
      isDemo: false,
      totalLeads: 0,
      newLeads: 0,
      qualifiedLeads: 0,
      highPriorityLeads: 0,
      wonLeads: 0,
      leadsThisMonth: 0,
      recentLeads: [],
    };
  }

  const now = new Date();
  const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1).toISOString();

  const totalLeads = leads.length;
  const newLeads = leads.filter(l => l.status === 'new').length;
  const qualifiedLeads = leads.filter(l => l.status === 'qualified').length;
  const highPriorityLeads = leads.filter(l => l.priority === 'urgent' || l.priority === 'high').length;
  const wonLeads = leads.filter(l => l.status === 'won').length;
  const leadsThisMonth = leads.filter(l => l.created_at >= startOfMonth).length;

  return {
    isDemo: false,
    totalLeads,
    newLeads,
    qualifiedLeads,
    highPriorityLeads,
    wonLeads,
    leadsThisMonth,
    recentLeads: leads.slice(0, 5),
  };
}

/**
 * Fetches filtered and paginated leads for the leads table.
 */
export async function getLeadsAction(params: {
  search?: string;
  status?: string;
  priority?: string;
  service?: string;
}) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    throw new Error(auth.error || 'Unauthorized');
  }

  if (!isSupabaseConfigured()) {
    let leads = getMockLeads();

    if (params.status && params.status !== 'all') {
      leads = leads.filter(l => l.status === params.status);
    }

    if (params.priority && params.priority !== 'all') {
      leads = leads.filter(l => l.priority === params.priority);
    }

    if (params.search && params.search.trim() !== '') {
      const term = params.search.toLowerCase();
      leads = leads.filter(
        l =>
          l.full_name.toLowerCase().includes(term) ||
          l.email.toLowerCase().includes(term) ||
          (l.company_name && l.company_name.toLowerCase().includes(term)) ||
          l.project_description.toLowerCase().includes(term)
      );
    }

    return { isDemo: true, leads };
  }

  const supabase = createAdminClient();
  if (!supabase) throw new Error('Database client error');

  let query = supabase.from('leads').select('*').order('created_at', { ascending: false });

  if (params.status && params.status !== 'all') {
    query = query.eq('status', params.status as LeadStatus);
  }

  if (params.priority && params.priority !== 'all') {
    query = query.eq('priority', params.priority as any);
  }

  const { data: leads, error } = await query;
  if (error || !leads) {
    console.error('Error fetching leads:', error);
    return { isDemo: false, leads: [] };
  }

  let filtered = leads;
  if (params.search && params.search.trim() !== '') {
    const term = params.search.toLowerCase();
    filtered = leads.filter(
      l =>
        l.full_name.toLowerCase().includes(term) ||
        l.email.toLowerCase().includes(term) ||
        (l.company_name && l.company_name.toLowerCase().includes(term)) ||
        l.project_description.toLowerCase().includes(term)
    );
  }

  return { isDemo: false, leads: filtered };
}

/**
 * Fetches a single lead with all activities and notes.
 */
export async function getLeadDetailAction(leadId: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    throw new Error(auth.error || 'Unauthorized');
  }

  if (!isSupabaseConfigured()) {
    const lead = getMockLeads().find(l => l.id === leadId);
    if (!lead) return null;
    return {
      lead,
      activities: getMockActivities(leadId),
      notes: getMockNotes(leadId),
    };
  }

  const supabase = createAdminClient();
  if (!supabase) throw new Error('Database client error');

  const { data: lead, error: leadError } = await supabase
    .from('leads')
    .select('*')
    .eq('id', leadId)
    .single();

  if (leadError || !lead) {
    return null;
  }

  const { data: activities } = await supabase
    .from('lead_activities')
    .select('*')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: false });

  const { data: notes } = await supabase
    .from('lead_notes')
    .select('*')
    .eq('lead_id', leadId)
    .order('created_at', { ascending: false });

  return {
    lead,
    activities: activities || [],
    notes: notes || [],
  };
}

/**
 * Updates a lead's status and logs an activity event.
 */
export async function updateLeadStatusAction(leadId: string, newStatus: LeadStatus) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: 'Unauthorized' };
  }

  if (!isSupabaseConfigured()) {
    updateMockLeadStatus(leadId, newStatus);
    return { success: true, message: `Status updated to ${newStatus}` };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: 'Database error' };

  const { error } = await supabase
    .from('leads')
    .update({ status: newStatus })
    .eq('id', leadId);

  if (error) {
    return { success: false, message: error.message };
  }

  // Record activity
  await supabase.from('lead_activities').insert({
    lead_id: leadId,
    activity_type: 'status_change',
    description: `Lead status changed to "${newStatus}" by ${auth.email || 'Admin'}.`,
    metadata: { newStatus, updatedBy: auth.email },
  });

  return { success: true, message: `Status updated to ${newStatus}` };
}

/**
 * Adds an internal note to a lead.
 */
export async function addLeadNoteAction(leadId: string, noteText: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: 'Unauthorized' };
  }

  if (!noteText || noteText.trim().length === 0) {
    return { success: false, message: 'Note text cannot be empty' };
  }

  if (!isSupabaseConfigured()) {
    const note = addMockLeadNote(leadId, noteText.trim(), auth.email || 'Admin');
    return { success: true, note };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: 'Database error' };

  const { data, error } = await supabase
    .from('lead_notes')
    .insert({
      lead_id: leadId,
      note: noteText.trim(),
      created_by: auth.email || 'Admin',
    })
    .select('*')
    .single();

  if (error) {
    return { success: false, message: error.message };
  }

  // Record activity
  await supabase.from('lead_activities').insert({
    lead_id: leadId,
    activity_type: 'note_added',
    description: `Internal note added by ${auth.email || 'Admin'}.`,
  });

  return { success: true, note: data };
}

/**
 * Generates an injection-safe CSV export string of all leads.
 */
export async function exportLeadsCsvString(): Promise<string> {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    throw new Error('Unauthorized');
  }

  const headers: { key: string; label: string }[] = [
    { key: 'id', label: 'Lead ID' },
    { key: 'full_name', label: 'Full Name' },
    { key: 'email', label: 'Email' },
    { key: 'phone', label: 'Phone' },
    { key: 'company_name', label: 'Company' },
    { key: 'website_url', label: 'Website' },
    { key: 'status', label: 'Status' },
    { key: 'score', label: 'Score' },
    { key: 'priority', label: 'Priority' },
    { key: 'budget_range', label: 'Budget Tier' },
    { key: 'timeline', label: 'Timeline' },
    { key: 'project_description', label: 'Project Description' },
    { key: 'ai_summary', label: 'AI Summary' },
    { key: 'created_at', label: 'Submission Date' },
  ];

  if (!isSupabaseConfigured()) {
    return generateSanitizedCsv(headers, getMockLeads() as any);
  }

  const supabase = createAdminClient();
  if (!supabase) throw new Error('Database error');

  const { data: leads } = await supabase
    .from('leads')
    .select('*')
    .order('created_at', { ascending: false });

  return generateSanitizedCsv(headers, (leads || []) as any);
}
