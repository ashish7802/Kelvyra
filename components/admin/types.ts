import type { LeadPriority, LeadStatus } from '@/lib/supabase/types';

export type AdminTab =
  | 'overview'
  | 'leads'
  | 'clients'
  | 'projects'
  | 'tasks'
  | 'finance'
  | 'analytics'
  | 'communications'
  | 'portfolio'
  | 'blog'
  | 'team'
  | 'notifications'
  | 'settings';

export type ExtendedLeadStatus = LeadStatus | 'negotiation';

export interface LeadItem {
  id: string;
  full_name: string;
  email: string;
  phone?: string | null;
  company_name?: string | null;
  website_url?: string | null;
  service_interests: string[];
  budget_range: string;
  timeline: string;
  project_description: string;
  business_challenge?: string | null;
  referral_source?: string | null;
  location?: string | null;
  assigned_to?: string | null;
  last_contacted_at?: string | null;
  status: LeadStatus;
  score: number;
  priority: LeadPriority;
  scoring_reasons?: string[];
  ai_summary?: string | null;
  created_at: string;
}

export interface ActivityItem {
  id: string;
  lead_id: string;
  activity_type: string;
  description: string;
  created_at: string;
}

export interface NoteItem {
  id: string;
  lead_id: string;
  note: string;
  created_by: string;
  created_at: string;
}

export type TaskStatus = 'todo' | 'in_progress' | 'done' | 'cancelled';
export type TaskPriority = 'urgent' | 'high' | 'medium' | 'low';

export interface TaskItem {
  id: string;
  title: string;
  description?: string | null;
  status: TaskStatus;
  priority: TaskPriority;
  due_date?: string | null;
  assigned_to?: string | null;
  lead_id?: string | null;
  client_id?: string | null;
  project_id?: string | null;
  created_by: string;
  created_at: string;
}

export type InvoiceStatus = 'draft' | 'sent' | 'paid' | 'overdue' | 'cancelled';

export interface InvoiceLineItem {
  description: string;
  qty: number;
  rate: number;
}

export interface InvoiceItem {
  id: string;
  invoice_number: string;
  client_id?: string | null;
  project_id?: string | null;
  title: string;
  line_items: InvoiceLineItem[];
  subtotal: number;
  tax_rate: number;
  total_amount: number;
  currency: string;
  status: InvoiceStatus;
  issue_date: string;
  due_date?: string | null;
  paid_at?: string | null;
  notes?: string | null;
  created_at: string;
}

export interface ExpenseItem {
  id: string;
  title: string;
  category: string;
  amount: number;
  currency: string;
  expense_date: string;
  vendor?: string | null;
  notes?: string | null;
  created_at: string;
}

export interface NotificationItem {
  id: string;
  title: string;
  body?: string | null;
  type: 'lead' | 'client' | 'project' | 'task' | 'invoice' | 'security' | 'info';
  is_read: boolean;
  link_tab?: string | null;
  created_at: string;
}

export interface CommunicationItem {
  id: string;
  lead_id?: string | null;
  client_id?: string | null;
  channel: 'email' | 'phone' | 'meeting' | 'note';
  direction: 'inbound' | 'outbound' | 'internal';
  subject?: string | null;
  body: string;
  status: string;
  sent_by: string;
  created_at: string;
}

export interface EmailTemplateItem {
  id: string;
  name: string;
  category: string;
  subject: string;
  body: string;
  created_at: string;
}

export interface TeamMemberItem {
  id: string;
  email: string;
  full_name: string;
  role: 'owner' | 'admin' | 'manager' | 'viewer';
  is_active: boolean;
  created_at: string;
}

export interface AgencySettingsItem {
  id: string;
  company_name: string;
  contact_email: string;
  website_url: string;
  address: string;
  currency: string;
  tax_rate: number;
  invoice_prefix: string;
  notification_prefs: {
    new_leads: boolean;
    overdue_tasks: boolean;
    invoice_updates: boolean;
  };
}

export interface SystemHealth {
  supabaseConfigured: boolean;
  serviceRoleConfigured: boolean;
  resendConfigured: boolean;
  geminiConfigured: boolean;
  adminEmail: string;
  siteUrl: string;
}

export const STATUS_BADGE: Record<string, string> = {
  new: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  contacted: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  qualified: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  proposal_sent: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  negotiation: 'bg-purple-500/15 text-purple-300 border-purple-500/30',
  won: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  lost: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  disqualified: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  active: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  paused: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  completed: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  archived: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  planned: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  in_progress: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  review: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  on_hold: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  todo: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  done: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  cancelled: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
  draft: 'bg-slate-500/15 text-slate-300 border-slate-500/30',
  sent: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  paid: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
  overdue: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
};

export const PRIORITY_BADGE: Record<string, string> = {
  urgent: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  high: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  medium: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  low: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
};

export const formatDate = (iso?: string | null) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleDateString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });
  } catch {
    return '—';
  }
};

export const formatDateTime = (iso?: string | null) => {
  if (!iso) return '—';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '—';
  }
};

export const formatMoney = (amount: number, currency = 'INR') => {
  try {
    return new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency,
      maximumFractionDigits: 0,
    }).format(amount || 0);
  } catch {
    return `${currency} ${Number(amount || 0).toFixed(0)}`;
  }
};
