'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { verifyAdminSession } from '@/actions/admin-leads';

export type ClientStatus = 'active' | 'paused' | 'completed' | 'archived';
export type ClientProjectStatus = 'planned' | 'in_progress' | 'review' | 'completed' | 'on_hold';
export type ClientProjectCategory =
  | 'web-development'
  | 'lead-generation'
  | 'data-research'
  | 'maintenance'
  | 'custom';

export interface CrmClient {
  id: string;
  lead_id?: string | null;
  full_name: string;
  email: string;
  phone?: string | null;
  company_name?: string | null;
  website_url?: string | null;
  status: ClientStatus;
  notes?: string | null;
  created_at: string;
  updated_at?: string;
}

export interface CrmProject {
  id: string;
  client_id?: string | null;
  title: string;
  category: ClientProjectCategory;
  status: ClientProjectStatus;
  budget?: string | null;
  deadline?: string | null;
  progress: number;
  summary?: string | null;
  created_at: string;
  updated_at?: string;
}

const ClientSchema = z.object({
  id: z.string().optional(),
  lead_id: z.string().optional().nullable(),
  full_name: z.string().trim().min(2, 'Client name is required').max(120),
  email: z.string().trim().email('Valid email is required').max(150),
  phone: z.string().trim().max(40).optional().nullable(),
  company_name: z.string().trim().max(120).optional().nullable(),
  website_url: z.string().trim().max(250).optional().nullable(),
  status: z.enum(['active', 'paused', 'completed', 'archived']).default('active'),
  notes: z.string().trim().max(2000).optional().nullable(),
});

const ProjectSchema = z.object({
  id: z.string().optional(),
  client_id: z.string().optional().nullable(),
  title: z.string().trim().min(2, 'Project title is required').max(150),
  category: z
    .enum(['web-development', 'lead-generation', 'data-research', 'maintenance', 'custom'])
    .default('web-development'),
  status: z
    .enum(['planned', 'in_progress', 'review', 'completed', 'on_hold'])
    .default('planned'),
  budget: z.string().trim().max(60).optional().nullable(),
  deadline: z.string().trim().optional().nullable(),
  progress: z.number().min(0).max(100).default(0),
  summary: z.string().trim().max(2000).optional().nullable(),
});

export async function deleteLeadAction(leadId: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: auth.error || 'Unauthorized' };
  }
  if (auth.role && !['owner', 'admin'].includes(auth.role)) {
    return { success: false, message: 'Only owners or admins can delete leads.' };
  }

  if (!isSupabaseConfigured()) {
    return { success: true, message: 'Lead removed (preview mode).' };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return {
      success: false,
      message: 'SUPABASE_SERVICE_ROLE_KEY is missing. Add it to .env.local to manage database records.',
    };
  }

  const { error } = await supabase.from('leads').delete().eq('id', leadId);
  if (error) return { success: false, message: error.message };

  revalidatePath('/admin');
  return { success: true, message: 'Lead deleted.' };
}

export async function convertLeadToClientAction(lead: {
  id: string;
  full_name: string;
  email: string;
  phone?: string | null;
  company_name?: string | null;
  website_url?: string | null;
  project_description?: string;
}) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: auth.error || 'Unauthorized' };
  }

  if (!isSupabaseConfigured()) {
    const demoClient: CrmClient = {
      id: `cli-${Date.now()}`,
      lead_id: lead.id,
      full_name: lead.full_name,
      email: lead.email,
      phone: lead.phone || null,
      company_name: lead.company_name || null,
      website_url: lead.website_url || null,
      status: 'active',
      notes: lead.project_description || null,
      created_at: new Date().toISOString(),
    };
    return { success: true, client: demoClient, message: 'Converted to client (preview mode).' };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return {
      success: false,
      message: 'SUPABASE_SERVICE_ROLE_KEY is missing. Configure it in .env.local.',
    };
  }

  const { data: client, error } = await supabase
    .from('clients')
    .insert({
      lead_id: lead.id,
      full_name: lead.full_name,
      email: lead.email,
      phone: lead.phone || null,
      company_name: lead.company_name || null,
      website_url: lead.website_url || null,
      status: 'active',
      notes: lead.project_description || null,
    })
    .select('*')
    .single();

  if (error) {
    return { success: false, message: error.message };
  }

  await supabase.from('leads').update({ status: 'won' }).eq('id', lead.id);
  await supabase.from('lead_activities').insert({
    lead_id: lead.id,
    activity_type: 'status_change',
    description: `Lead converted to active client by ${auth.email || 'Admin'}.`,
  });

  revalidatePath('/admin');
  return { success: true, client: client as CrmClient, message: 'Lead converted to active client.' };
}

export async function upsertClientAction(input: unknown) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: auth.error || 'Unauthorized' };
  }

  const parsed = ClientSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message || 'Invalid client data.' };
  }

  const data = parsed.data;
  const payload = {
    full_name: data.full_name,
    email: data.email,
    phone: data.phone || null,
    company_name: data.company_name || null,
    website_url: data.website_url || null,
    status: data.status,
    notes: data.notes || null,
  };

  if (!isSupabaseConfigured()) {
    const client: CrmClient = {
      id: data.id || `cli-${Date.now()}`,
      ...payload,
      created_at: new Date().toISOString(),
    };
    return { success: true, client, message: 'Client saved (preview mode).' };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return {
      success: false,
      message: 'SUPABASE_SERVICE_ROLE_KEY is missing. Configure it in .env.local.',
    };
  }

  const res = data.id
    ? await supabase.from('clients').update(payload).eq('id', data.id).select('*').single()
    : await supabase.from('clients').insert(payload).select('*').single();

  if (res.error) return { success: false, message: res.error.message };
  revalidatePath('/admin');
  return { success: true, client: res.data as CrmClient, message: 'Client saved.' };
}

export async function deleteClientAction(clientId: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: auth.error || 'Unauthorized' };
  }
  if (auth.role && !['owner', 'admin'].includes(auth.role)) {
    return { success: false, message: 'Only owners or admins can delete clients.' };
  }

  if (!isSupabaseConfigured()) {
    return { success: true, message: 'Client removed (preview mode).' };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return { success: false, message: 'SUPABASE_SERVICE_ROLE_KEY is missing.' };
  }

  const { error } = await supabase.from('clients').delete().eq('id', clientId);
  if (error) return { success: false, message: error.message };

  revalidatePath('/admin');
  return { success: true, message: 'Client deleted.' };
}

export async function upsertClientProjectAction(input: unknown) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: auth.error || 'Unauthorized' };
  }

  const parsed = ProjectSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message || 'Invalid project data.' };
  }

  const data = parsed.data;
  const payload = {
    client_id: data.client_id || null,
    title: data.title,
    category: data.category,
    status: data.status,
    budget: data.budget || null,
    deadline: data.deadline || null,
    progress: data.progress,
    summary: data.summary || null,
  };

  if (!isSupabaseConfigured()) {
    const project: CrmProject = {
      id: data.id || `prj-${Date.now()}`,
      ...payload,
      created_at: new Date().toISOString(),
    };
    return { success: true, project, message: 'Project saved (preview mode).' };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return {
      success: false,
      message: 'SUPABASE_SERVICE_ROLE_KEY is missing. Configure it in .env.local.',
    };
  }

  const res = data.id
    ? await supabase.from('client_projects').update(payload).eq('id', data.id).select('*').single()
    : await supabase.from('client_projects').insert(payload).select('*').single();

  if (res.error) return { success: false, message: res.error.message };
  revalidatePath('/admin');
  return { success: true, project: res.data as CrmProject, message: 'Project saved.' };
}

export async function deleteClientProjectAction(projectId: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: auth.error || 'Unauthorized' };
  }
  if (auth.role && !['owner', 'admin'].includes(auth.role)) {
    return { success: false, message: 'Only owners or admins can delete projects.' };
  }

  if (!isSupabaseConfigured()) {
    return { success: true, message: 'Project removed (preview mode).' };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return { success: false, message: 'SUPABASE_SERVICE_ROLE_KEY is missing.' };
  }

  const { error } = await supabase.from('client_projects').delete().eq('id', projectId);
  if (error) return { success: false, message: error.message };

  revalidatePath('/admin');
  return { success: true, message: 'Project deleted.' };
}
