'use server';

import { z } from 'zod';
import { revalidatePath } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { verifyAdminSession } from '@/actions/admin-leads';
import { calculateLeadScore } from '@/lib/scoring/lead-score';
import { addMockLead } from '@/lib/storage/mock-leads';
import type { LeadStatus } from '@/lib/supabase/types';
import type {
  AgencySettingsItem,
  CommunicationItem,
  EmailTemplateItem,
  ExpenseItem,
  InvoiceItem,
  InvoiceStatus,
  LeadItem,
  TaskItem,
  TaskPriority,
  TaskStatus,
} from '@/components/admin/types';

function dbMissingError(msg?: string) {
  return (
    msg ||
    'Database service key missing. Add SUPABASE_SERVICE_ROLE_KEY in .env.local and Vercel to persist changes.'
  );
}

// ============================================================================
// LEADS: Create & Bulk Status
// ============================================================================

const AdminCreateLeadSchema = z.object({
  full_name: z.string().trim().min(2),
  email: z.string().trim().email(),
  phone: z.string().trim().optional().nullable(),
  company_name: z.string().trim().optional().nullable(),
  website_url: z.string().trim().optional().nullable(),
  service_interests: z.array(z.string()).default(['Web Development']),
  budget_range: z.string().trim().default('Custom Scope'),
  timeline: z.string().trim().default('1 - 2 Months'),
  project_description: z.string().trim().min(5),
  referral_source: z.string().trim().optional().nullable(),
  location: z.string().trim().optional().nullable(),
  assigned_to: z.string().trim().optional().nullable(),
  status: z
    .enum(['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost', 'disqualified'])
    .default('new'),
});

export async function createLeadAdminAction(input: unknown) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };

  const parsed = AdminCreateLeadSchema.safeParse(input);
  if (!parsed.success) {
    return { success: false, message: parsed.error.issues[0]?.message || 'Invalid lead fields.' };
  }

  const d = parsed.data;
  const scoring = calculateLeadScore({
    serviceInterests: d.service_interests,
    budgetRange: d.budget_range,
    timeline: d.timeline,
    projectDescription: d.project_description,
    websiteUrl: d.website_url || undefined,
    companyName: d.company_name || undefined,
  });

  if (!isSupabaseConfigured()) {
    const created = addMockLead({
      full_name: d.full_name,
      email: d.email,
      phone: d.phone || null,
      company_name: d.company_name || null,
      website_url: d.website_url || null,
      service_interests: d.service_interests,
      budget_range: d.budget_range,
      timeline: d.timeline,
      business_challenge: null,
      project_description: d.project_description,
      referral_source: d.referral_source || 'Manual',
      privacy_consent: true,
      assigned_to: d.assigned_to || auth.email || null,
      status: d.status as LeadStatus,
      score: scoring.score,
      priority: scoring.priority,
      scoring_reasons: scoring.reasons,
      ai_summary: null,
    });
    const lead: LeadItem = {
      ...created,
      location: d.location || null,
    };
    return { success: true, lead, message: 'Lead created (preview mode).' };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { data, error } = await supabase
    .from('leads')
    .insert({
      full_name: d.full_name,
      email: d.email,
      phone: d.phone || null,
      company_name: d.company_name || null,
      website_url: d.website_url || null,
      service_interests: d.service_interests,
      budget_range: d.budget_range,
      timeline: d.timeline,
      project_description: d.project_description,
      referral_source: d.referral_source || 'Manual',
      privacy_consent: true,
      status: d.status,
      score: scoring.score,
      priority: scoring.priority,
      scoring_reasons: scoring.reasons,
    })
    .select('*')
    .single();

  if (error) return { success: false, message: error.message };

  await supabase.from('lead_activities').insert({
    lead_id: data.id,
    activity_type: 'created',
    description: `Lead added manually by ${auth.email || 'Admin'}.`,
  });

  revalidatePath('/admin');
  return { success: true, lead: data as LeadItem, message: 'Lead created.' };
}

const ALLOWED_LEAD_STATUSES = new Set([
  'new',
  'contacted',
  'qualified',
  'proposal_sent',
  'won',
  'lost',
  'disqualified',
]);

export async function bulkUpdateLeadStatusAction(ids: string[], status: LeadStatus) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };
  if (!ids.length) return { success: false, message: 'No leads selected.' };
  if (!ALLOWED_LEAD_STATUSES.has(status)) {
    return { success: false, message: 'Invalid lead status.' };
  }
  const safeIds = ids.filter((id) => typeof id === 'string' && id.trim() !== '').slice(0, 200);
  if (!safeIds.length) return { success: false, message: 'No valid lead IDs provided.' };

  if (!isSupabaseConfigured()) return { success: true, message: `Updated ${safeIds.length} leads (preview).` };

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { error } = await supabase.from('leads').update({ status }).in('id', safeIds);
  if (error) return { success: false, message: error.message };

  revalidatePath('/admin');
  return { success: true, message: `Updated ${safeIds.length} leads to ${status.replace('_', ' ')}.` };
}

// ============================================================================
// TASKS
// ============================================================================

const TaskSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2, 'Task title is required').max(180),
  description: z.string().trim().max(2000).optional().nullable(),
  status: z.enum(['todo', 'in_progress', 'done', 'cancelled']).default('todo'),
  priority: z.enum(['urgent', 'high', 'medium', 'low']).default('medium'),
  due_date: z.string().trim().optional().nullable(),
  assigned_to: z.string().trim().optional().nullable(),
  lead_id: z.string().optional().nullable(),
  client_id: z.string().optional().nullable(),
  project_id: z.string().optional().nullable(),
});

export async function upsertTaskAction(input: unknown) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };

  const parsed = TaskSchema.safeParse(input);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message || 'Invalid task.' };

  const d = parsed.data;
  const payload = {
    title: d.title,
    description: d.description || null,
    status: d.status as TaskStatus,
    priority: d.priority as TaskPriority,
    due_date: d.due_date || null,
    assigned_to: d.assigned_to || auth.email || 'ashish@kelvyra.in',
    lead_id: d.lead_id || null,
    client_id: d.client_id || null,
    project_id: d.project_id || null,
    created_by: auth.email || 'ashish@kelvyra.in',
  };

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      task: { id: d.id || `tsk-${Date.now()}`, ...payload, created_at: new Date().toISOString() } as TaskItem,
      message: 'Task saved (preview mode).',
    };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const res = d.id
    ? await supabase.from('tasks').update(payload).eq('id', d.id).select('*').single()
    : await supabase.from('tasks').insert(payload).select('*').single();

  if (res.error) return { success: false, message: res.error.message };
  revalidatePath('/admin');
  return { success: true, task: res.data as TaskItem, message: 'Task saved.' };
}

export async function deleteTaskAction(id: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };
  if (!isSupabaseConfigured()) return { success: true, message: 'Task deleted (preview).' };

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { error } = await supabase.from('tasks').delete().eq('id', id);
  if (error) return { success: false, message: error.message };
  revalidatePath('/admin');
  return { success: true, message: 'Task deleted.' };
}

// ============================================================================
// INVOICES & EXPENSES
// ============================================================================

const InvoiceSchema = z.object({
  id: z.string().optional(),
  invoice_number: z.string().trim().min(2).max(40),
  client_id: z.string().optional().nullable(),
  project_id: z.string().optional().nullable(),
  title: z.string().trim().min(2).max(150),
  line_items: z
    .array(
      z.object({
        description: z.string().trim().min(1),
        qty: z.number().min(0),
        rate: z.number().min(0),
      })
    )
    .min(1, 'Add at least one line item'),
  tax_rate: z.number().min(0).max(100).default(0),
  currency: z.string().trim().default('INR'),
  status: z.enum(['draft', 'sent', 'paid', 'overdue', 'cancelled']).default('draft'),
  issue_date: z.string().trim(),
  due_date: z.string().trim().optional().nullable(),
  notes: z.string().trim().max(2000).optional().nullable(),
});

export async function upsertInvoiceAction(input: unknown) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };

  const parsed = InvoiceSchema.safeParse(input);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message || 'Invalid invoice.' };

  const d = parsed.data;
  const subtotal = d.line_items.reduce((sum, li) => sum + li.qty * li.rate, 0);
  const total_amount = subtotal + subtotal * (d.tax_rate / 100);

  const payload = {
    invoice_number: d.invoice_number,
    client_id: d.client_id || null,
    project_id: d.project_id || null,
    title: d.title,
    line_items: d.line_items,
    subtotal,
    tax_rate: d.tax_rate,
    total_amount,
    currency: d.currency,
    status: d.status as InvoiceStatus,
    issue_date: d.issue_date,
    due_date: d.due_date || null,
    paid_at: d.status === 'paid' ? new Date().toISOString() : null,
    notes: d.notes || null,
  };

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      invoice: { id: d.id || `inv-${Date.now()}`, ...payload, created_at: new Date().toISOString() } as InvoiceItem,
      message: 'Invoice saved (preview mode).',
    };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const res = d.id
    ? await supabase.from('invoices').update(payload).eq('id', d.id).select('*').single()
    : await supabase.from('invoices').insert(payload).select('*').single();

  if (res.error) return { success: false, message: res.error.message };
  revalidatePath('/admin');
  return { success: true, invoice: res.data as InvoiceItem, message: 'Invoice saved.' };
}

export async function deleteInvoiceAction(id: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };
  if (!isSupabaseConfigured()) return { success: true, message: 'Invoice deleted (preview).' };

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { error } = await supabase.from('invoices').delete().eq('id', id);
  if (error) return { success: false, message: error.message };
  revalidatePath('/admin');
  return { success: true, message: 'Invoice deleted.' };
}

const ExpenseSchema = z.object({
  id: z.string().optional(),
  title: z.string().trim().min(2).max(150),
  category: z.string().trim().default('software'),
  amount: z.number().min(0),
  currency: z.string().trim().default('INR'),
  expense_date: z.string().trim(),
  vendor: z.string().trim().optional().nullable(),
  notes: z.string().trim().max(1000).optional().nullable(),
});

export async function upsertExpenseAction(input: unknown) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };

  const parsed = ExpenseSchema.safeParse(input);
  if (!parsed.success) return { success: false, message: parsed.error.issues[0]?.message || 'Invalid expense.' };

  const d = parsed.data;
  const payload = {
    title: d.title,
    category: d.category,
    amount: d.amount,
    currency: d.currency,
    expense_date: d.expense_date,
    vendor: d.vendor || null,
    notes: d.notes || null,
  };

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      expense: { id: d.id || `exp-${Date.now()}`, ...payload, created_at: new Date().toISOString() } as ExpenseItem,
      message: 'Expense saved (preview mode).',
    };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const res = d.id
    ? await supabase.from('expenses').update(payload).eq('id', d.id).select('*').single()
    : await supabase.from('expenses').insert(payload).select('*').single();

  if (res.error) return { success: false, message: res.error.message };
  revalidatePath('/admin');
  return { success: true, expense: res.data as ExpenseItem, message: 'Expense saved.' };
}

export async function deleteExpenseAction(id: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };
  if (!isSupabaseConfigured()) return { success: true, message: 'Expense deleted (preview).' };

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { error } = await supabase.from('expenses').delete().eq('id', id);
  if (error) return { success: false, message: error.message };
  revalidatePath('/admin');
  return { success: true, message: 'Expense deleted.' };
}

// ============================================================================
// NOTIFICATIONS
// ============================================================================

export async function markNotificationReadAction(id: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: 'Unauthorized' };
  if (!isSupabaseConfigured()) return { success: true };
  const supabase = createAdminClient();
  if (!supabase) return { success: false };
  await supabase.from('notifications').update({ is_read: true }).eq('id', id);
  revalidatePath('/admin');
  return { success: true };
}

export async function markAllNotificationsReadAction() {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: 'Unauthorized' };
  if (!isSupabaseConfigured()) return { success: true };
  const supabase = createAdminClient();
  if (!supabase) return { success: false };
  await supabase.from('notifications').update({ is_read: true }).eq('is_read', false);
  revalidatePath('/admin');
  return { success: true };
}

// ============================================================================
// COMMUNICATIONS & EMAIL TEMPLATES
// ============================================================================

export async function logCommunicationAction(input: {
  lead_id?: string | null;
  client_id?: string | null;
  channel: 'email' | 'phone' | 'meeting' | 'note';
  direction: 'inbound' | 'outbound' | 'internal';
  subject?: string | null;
  body: string;
}) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };
  if (!input.body.trim()) return { success: false, message: 'Message body is required.' };

  const payload = {
    lead_id: input.lead_id || null,
    client_id: input.client_id || null,
    channel: input.channel,
    direction: input.direction,
    subject: input.subject || null,
    body: input.body.trim(),
    status: 'logged',
    sent_by: auth.email || 'ashish@kelvyra.in',
  };

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      item: { id: `com-${Date.now()}`, ...payload, created_at: new Date().toISOString() } as CommunicationItem,
      message: 'Communication logged (preview).',
    };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { data, error } = await supabase.from('communications').insert(payload).select('*').single();
  if (error) return { success: false, message: error.message };
  revalidatePath('/admin');
  return { success: true, item: data as CommunicationItem, message: 'Communication logged.' };
}

export async function upsertEmailTemplateAction(input: {
  id?: string;
  name: string;
  category: string;
  subject: string;
  body: string;
}) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };
  if (!input.name.trim() || !input.subject.trim() || !input.body.trim()) {
    return { success: false, message: 'Name, subject, and body are required.' };
  }

  const payload = {
    name: input.name.trim(),
    category: input.category || 'follow-up',
    subject: input.subject.trim(),
    body: input.body.trim(),
  };

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      template: { id: input.id || `tpl-${Date.now()}`, ...payload, created_at: new Date().toISOString() } as EmailTemplateItem,
      message: 'Template saved (preview).',
    };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const res = input.id
    ? await supabase.from('email_templates').update(payload).eq('id', input.id).select('*').single()
    : await supabase.from('email_templates').insert(payload).select('*').single();

  if (res.error) return { success: false, message: res.error.message };
  revalidatePath('/admin');
  return { success: true, template: res.data as EmailTemplateItem, message: 'Template saved.' };
}

export async function deleteEmailTemplateAction(id: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: auth.error || 'Unauthorized' };
  if (!isSupabaseConfigured()) return { success: true, message: 'Template removed (preview).' };

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { error } = await supabase.from('email_templates').delete().eq('id', id);
  if (error) return { success: false, message: error.message };
  revalidatePath('/admin');
  return { success: true, message: 'Template deleted.' };
}

// ============================================================================
// TEAM & SETTINGS (Owner-only for mutations)
// ============================================================================

export async function updateTeamMemberAction(id: string, role: string, is_active: boolean) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: 'Unauthorized' };

  const ownerEmail = (process.env.ADMIN_EMAIL || 'ashish@kelvyra.in').toLowerCase();
  if (auth.email?.toLowerCase() !== ownerEmail) {
    return { success: false, message: 'Only the owner account can change roles or deactivate members.' };
  }

  if (!['admin', 'manager', 'viewer'].includes(role)) {
    return { success: false, message: 'Invalid role selection.' };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { error } = await supabase
    .from('admin_profiles')
    .update({ role, is_active })
    .eq('id', id)
    .neq('email', ownerEmail);

  if (error) return { success: false, message: error.message };
  revalidatePath('/admin');
  return { success: true, message: 'Team member updated.' };
}

export async function updateAgencySettingsAction(input: Partial<AgencySettingsItem>) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) return { success: false, message: 'Unauthorized' };

  const ownerEmail = (process.env.ADMIN_EMAIL || 'ashish@kelvyra.in').toLowerCase();
  if (auth.email?.toLowerCase() !== ownerEmail) {
    return { success: false, message: 'Only the owner account can modify agency settings.' };
  }

  const payload = {
    id: 'default',
    company_name: (input.company_name || 'Kelvyra').trim(),
    contact_email: (input.contact_email || 'contact@kelvyra.in').trim(),
    website_url: (input.website_url || 'https://www.kelvyra.in').trim(),
    address: (input.address || 'Lucknow, Uttar Pradesh, India').trim(),
    currency: input.currency || 'INR',
    tax_rate: Number(input.tax_rate ?? 18),
    invoice_prefix: (input.invoice_prefix || 'KLV').trim().toUpperCase(),
    notification_prefs: input.notification_prefs || {
      new_leads: true,
      overdue_tasks: true,
      invoice_updates: true,
    },
  };

  if (!isSupabaseConfigured()) {
    return { success: true, settings: payload as AgencySettingsItem, message: 'Settings saved (preview).' };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: dbMissingError() };

  const { data, error } = await supabase
    .from('agency_settings')
    .upsert(payload)
    .select('*')
    .single();

  if (error) return { success: false, message: error.message };
  revalidatePath('/admin');
  return { success: true, settings: data as AgencySettingsItem, message: 'Settings saved.' };
}
