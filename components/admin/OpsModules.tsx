'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import {
  CheckCircle2,
  Download,
  KeyRound,
  Bell,
  ShieldCheck,
  XCircle,
  Plus,
  Trash2,
  Send,
} from 'lucide-react';
import type { CrmClient, CrmProject } from '@/actions/crm';
import {
  type AgencySettingsItem,
  type CommunicationItem,
  type EmailTemplateItem,
  type ExpenseItem,
  type InvoiceItem,
  type LeadItem,
  type NotificationItem,
  type SystemHealth,
  type TeamMemberItem,
  formatDateTime,
  formatMoney,
} from './types';

// ================= ANALYTICS =================
export function AnalyticsModule({
  leads,
  clients,
  projects,
  invoices,
  expenses,
  currency,
}: {
  leads: LeadItem[];
  clients: CrmClient[];
  projects: CrmProject[];
  invoices: InvoiceItem[];
  expenses: ExpenseItem[];
  currency: string;
}) {
  const bySource = new Map<string, number>();
  const byService = new Map<string, number>();
  leads.forEach((l) => {
    const src = l.referral_source || 'Website Form';
    bySource.set(src, (bySource.get(src) || 0) + 1);
    (l.service_interests || ['Unspecified']).forEach((s) => {
      byService.set(s, (byService.get(s) || 0) + 1);
    });
  });

  const paid = invoices.filter((i) => i.status === 'paid').reduce((s, i) => s + Number(i.total_amount || 0), 0);
  const exp = expenses.reduce((s, e) => s + Number(e.amount || 0), 0);

  const csvCell = (val: unknown) => {
    let s = String(val ?? '');
    if (/^[=+\-@\t\r]/.test(s)) s = `'${s}`;
    return `"${s.replace(/"/g, '""')}"`;
  };

  const exportReport = () => {
    const rows = [
      ['Metric', 'Value'],
      ['Total Leads', leads.length],
      ['Won Leads', leads.filter((l) => l.status === 'won').length],
      ['Total Clients', clients.length],
      ['Total Projects', projects.length],
      ['Completed Projects', projects.filter((p) => p.status === 'completed').length],
      ['Paid Revenue', `${currency} ${paid}`],
      ['Total Expenses', `${currency} ${exp}`],
      ['Net Cashflow', `${currency} ${paid - exp}`],
    ]
      .map((r) => r.map(csvCell).join(','))
      .join('\n');
    const blob = new Blob([rows], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `kelvyra-report-${new Date().toISOString().slice(0, 10)}.csv`;
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-bold text-white">Analytics &amp; Business Reports</h2>
          <p className="text-xs text-[#64748B]">100% real metrics calculated from your live database records.</p>
        </div>
        <button type="button" onClick={exportReport} className="btn-secondary text-xs py-2 px-4">
          <Download className="w-3.5 h-3.5" />
          <span>Export Summary CSV</span>
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="card-studio">
          <h3 className="text-sm font-bold text-white mb-4">Leads by Service Vertical</h3>
          {byService.size === 0 ? (
            <p className="text-xs text-[#64748B] py-6 text-center">No lead data yet.</p>
          ) : (
            <div className="space-y-3">
              {[...byService.entries()].map(([name, count]) => (
                <div key={name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#CBD5E1]">{name}</span>
                    <span className="font-mono text-white">{count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#06B6D4]"
                      style={{ width: `${Math.round((count / Math.max(leads.length, 1)) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="card-studio">
          <h3 className="text-sm font-bold text-white mb-4">Leads by Acquisition Source</h3>
          {bySource.size === 0 ? (
            <p className="text-xs text-[#64748B] py-6 text-center">No source data yet.</p>
          ) : (
            <div className="space-y-3">
              {[...bySource.entries()].map(([name, count]) => (
                <div key={name}>
                  <div className="flex justify-between text-xs mb-1">
                    <span className="text-[#CBD5E1]">{name}</span>
                    <span className="font-mono text-white">{count}</span>
                  </div>
                  <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                    <div
                      className="h-full rounded-full bg-[#10B981]"
                      style={{ width: `${Math.round((count / Math.max(leads.length, 1)) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <div className="card-studio grid grid-cols-2 sm:grid-cols-4 gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase text-[#64748B]">Paid Revenue</span>
          <p className="text-xl font-bold text-[#34D399] mt-1">{formatMoney(paid, currency)}</p>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-[#64748B]">Expenses</span>
          <p className="text-xl font-bold text-rose-300 mt-1">{formatMoney(exp, currency)}</p>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-[#64748B]">Active Projects</span>
          <p className="text-xl font-bold text-white mt-1">{projects.filter((p) => p.status === 'in_progress').length}</p>
        </div>
        <div>
          <span className="text-[10px] font-mono uppercase text-[#64748B]">Completed Projects</span>
          <p className="text-xl font-bold text-[#22D3EE] mt-1">{projects.filter((p) => p.status === 'completed').length}</p>
        </div>
      </div>
    </div>
  );
}

// ================= COMMUNICATIONS =================
export function CommunicationsModule({
  items,
  templates,
  leads,
  clients,
  isPending,
  onLog,
  onSaveTemplate,
  onDeleteTemplate,
}: {
  items: CommunicationItem[];
  templates: EmailTemplateItem[];
  leads: LeadItem[];
  clients: CrmClient[];
  isPending: boolean;
  onLog: (data: {
    channel: 'email' | 'phone' | 'meeting' | 'note';
    direction: 'inbound' | 'outbound' | 'internal';
    subject: string;
    body: string;
    lead_id?: string | null;
    client_id?: string | null;
  }) => void;
  onSaveTemplate: (t: { name: string; category: string; subject: string; body: string }) => void;
  onDeleteTemplate: (id: string) => void;
}) {
  const [channel, setChannel] = useState<'email' | 'phone' | 'meeting' | 'note'>('email');
  const [direction, setDirection] = useState<'inbound' | 'outbound' | 'internal'>('outbound');
  const [subject, setSubject] = useState('');
  const [body, setBody] = useState('');
  const [leadId, setLeadId] = useState('');
  const [clientId, setClientId] = useState('');

  const [tplName, setTplName] = useState('');
  const [tplSubject, setTplSubject] = useState('');
  const [tplBody, setTplBody] = useState('');

  const handleLog = (e: React.FormEvent) => {
    e.preventDefault();
    if (!body.trim()) return;
    onLog({ channel, direction, subject, body, lead_id: leadId || null, client_id: clientId || null });
    setSubject('');
    setBody('');
  };

  const handleSaveTpl = (e: React.FormEvent) => {
    e.preventDefault();
    if (!tplName.trim() || !tplSubject.trim() || !tplBody.trim()) return;
    onSaveTemplate({ name: tplName, category: 'follow-up', subject: tplSubject, body: tplBody });
    setTplName('');
    setTplSubject('');
    setTplBody('');
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <div className="lg:col-span-7 space-y-5">
        <form onSubmit={handleLog} className="card-studio space-y-3">
          <h3 className="text-sm font-bold text-white">Log Correspondence</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            <select value={channel} onChange={(e) => setChannel(e.target.value as 'email' | 'phone' | 'meeting' | 'note')} className="form-input-custom text-xs py-2">
              <option value="email">Email</option>
              <option value="phone">Phone</option>
              <option value="meeting">Meeting</option>
              <option value="note">Internal Note</option>
            </select>
            <select value={direction} onChange={(e) => setDirection(e.target.value as 'inbound' | 'outbound' | 'internal')} className="form-input-custom text-xs py-2">
              <option value="outbound">Outbound</option>
              <option value="inbound">Inbound</option>
              <option value="internal">Internal</option>
            </select>
            <select value={leadId} onChange={(e) => setLeadId(e.target.value)} className="form-input-custom text-xs py-2">
              <option value="">Link Lead</option>
              {leads.map((l) => (
                <option key={l.id} value={l.id}>{l.full_name}</option>
              ))}
            </select>
            <select value={clientId} onChange={(e) => setClientId(e.target.value)} className="form-input-custom text-xs py-2">
              <option value="">Link Client</option>
              {clients.map((c) => (
                <option key={c.id} value={c.id}>{c.full_name}</option>
              ))}
            </select>
          </div>
          <input
            placeholder="Subject (optional)"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            className="form-input-custom text-sm py-2"
          />
          <textarea
            required
            rows={3}
            placeholder="Summary of email, call, or meeting..."
            value={body}
            onChange={(e) => setBody(e.target.value)}
            className="form-input-custom text-sm py-2"
          />
          <div className="flex justify-end">
            <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-4">
              <Send className="w-3.5 h-3.5" />
              <span>Log Activity</span>
            </button>
          </div>
        </form>

        <div className="card-studio p-0 overflow-hidden divide-y divide-white/[0.06]">
          <div className="px-5 py-3.5 border-b border-white/[0.07]">
            <h3 className="text-sm font-bold text-white">Communication History ({items.length})</h3>
          </div>
          {items.map((item) => (
            <div key={item.id} className="px-5 py-4 space-y-1">
              <div className="flex items-center justify-between gap-2 text-[11px] font-mono">
                <span className="uppercase text-[#22D3EE]">
                  {item.channel} &middot; {item.direction}
                </span>
                <span className="text-[#64748B]">{formatDateTime(item.created_at)}</span>
              </div>
              {item.subject && <p className="text-sm font-semibold text-white">{item.subject}</p>}
              <p className="text-xs text-[#CBD5E1] leading-relaxed">{item.body}</p>
            </div>
          ))}
          {items.length === 0 && (
            <p className="px-5 py-10 text-xs text-[#64748B] text-center">No communications logged yet.</p>
          )}
        </div>
      </div>

      <div className="lg:col-span-5 space-y-5">
        <form onSubmit={handleSaveTpl} className="card-studio space-y-3">
          <h3 className="text-sm font-bold text-white flex items-center gap-2">
            <Plus className="w-4 h-4 text-[#22D3EE]" />
            <span>New Email Template</span>
          </h3>
          <input required placeholder="Template Name" value={tplName} onChange={(e) => setTplName(e.target.value)} className="form-input-custom text-xs py-2" />
          <input required placeholder="Email Subject" value={tplSubject} onChange={(e) => setTplSubject(e.target.value)} className="form-input-custom text-xs py-2" />
          <textarea required rows={3} placeholder="Email body..." value={tplBody} onChange={(e) => setTplBody(e.target.value)} className="form-input-custom text-xs py-2" />
          <button type="submit" disabled={isPending} className="btn-secondary w-full justify-center text-xs py-2">
            Save Template
          </button>
        </form>

        <div className="card-studio space-y-3">
          <h3 className="text-sm font-bold text-white">Saved Templates ({templates.length})</h3>
          {templates.map((t) => (
            <div key={t.id} className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3.5 text-xs space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-semibold text-white">{t.name}</span>
                <button type="button" onClick={() => onDeleteTemplate(t.id)} className="text-rose-400 hover:opacity-80 cursor-pointer">
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
              <p className="text-[#22D3EE]">{t.subject}</p>
              <p className="text-[#94A3B8] line-clamp-2">{t.body}</p>
            </div>
          ))}
          {templates.length === 0 && (
            <p className="text-xs text-[#64748B]">No templates saved yet.</p>
          )}
        </div>
      </div>
    </div>
  );
}

// ================= TEAM & ACCESS =================
export function TeamModule({
  team,
  adminEmail,
  adminRole,
  onUpdateMember,
}: {
  team: TeamMemberItem[];
  adminEmail: string;
  adminRole: string;
  onUpdateMember: (id: string, role: string, is_active: boolean) => void;
}) {
  const isOwner = adminRole === 'owner';
  return (
    <div className="space-y-6">
      <div className="card-studio flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="text-[10px] font-mono uppercase tracking-wider text-[#34D399]">Owner Account</span>
          <h3 className="text-lg font-bold text-white mt-0.5">{adminEmail}</h3>
          <p className="text-xs text-[#94A3B8]">Role: <strong className="text-white uppercase">{adminRole}</strong> &middot; Email &amp; Password Auth Only</p>
        </div>
        <Link href="/auth/update-password" className="btn-primary text-xs py-2.5 px-4">
          <KeyRound className="w-3.5 h-3.5" />
          <span>Change Password</span>
        </Link>
      </div>

      <div className="card-studio p-0 overflow-hidden">
        <div className="px-5 py-4 border-b border-white/[0.07]">
          <h3 className="text-sm font-bold text-white">Team Directory ({team.length})</h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full text-left text-sm">
            <thead className="bg-[#05080F] text-[11px] font-mono uppercase text-[#64748B] border-b border-white/[0.07]">
              <tr>
                <th className="px-5 py-3">Member</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Status</th>
                <th className="px-5 py-3 text-right">Manage</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {team.map((m) => (
                <tr key={m.id}>
                  <td className="px-5 py-4">
                    <p className="font-semibold text-white">{m.full_name}</p>
                    <p className="text-xs text-[#94A3B8]">{m.email}</p>
                  </td>
                  <td className="px-5 py-4 font-mono text-xs uppercase text-[#22D3EE]">{m.role}</td>
                  <td className="px-5 py-4 text-xs">
                    <span className={m.is_active ? 'text-[#34D399]' : 'text-rose-400'}>
                      {m.is_active ? 'Active' : 'Disabled'}
                    </span>
                  </td>
                  <td className="px-5 py-4 text-right">
                    {isOwner && m.role !== 'owner' ? (
                      <button
                        type="button"
                        onClick={() => onUpdateMember(m.id, m.role, !m.is_active)}
                        className="btn-secondary text-xs py-1.5 px-3"
                      >
                        {m.is_active ? 'Deactivate' : 'Reactivate'}
                      </button>
                    ) : (
                      <span className="text-xs text-[#64748B]">Protected</span>
                    )}
                  </td>
                </tr>
              ))}
              {team.length === 0 && (
                <tr>
                  <td colSpan={4} className="px-5 py-10 text-center text-xs text-[#64748B]">
                    Run the RBAC SQL migration in Supabase to list team profiles from <code className="font-mono">admin_profiles</code>.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

// ================= NOTIFICATIONS =================
export function NotificationsModule({
  notifications,
  onMarkRead,
  onMarkAllRead,
}: {
  notifications: NotificationItem[];
  onMarkRead: (id: string) => void;
  onMarkAllRead: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-base font-bold text-white flex items-center gap-2">
          <Bell className="w-4 h-4 text-[#22D3EE]" />
          <span>Notifications ({notifications.filter((n) => !n.is_read).length} unread)</span>
        </h2>
        {notifications.some((n) => !n.is_read) && (
          <button type="button" onClick={onMarkAllRead} className="btn-secondary text-xs py-1.5 px-3">
            Mark all as read
          </button>
        )}
      </div>

      <div className="card-studio p-0 overflow-hidden divide-y divide-white/[0.06]">
        {notifications.map((n) => (
          <div
            key={n.id}
            className={`px-5 py-4 flex items-start justify-between gap-4 ${n.is_read ? 'opacity-65' : 'bg-[#06B6D4]/[0.04]'}`}
          >
            <div>
              <p className="text-sm font-semibold text-white">{n.title}</p>
              {n.body && <p className="text-xs text-[#94A3B8] mt-0.5">{n.body}</p>}
              <p className="text-[10px] font-mono text-[#64748B] mt-1">{formatDateTime(n.created_at)}</p>
            </div>
            {!n.is_read && (
              <button
                type="button"
                onClick={() => onMarkRead(n.id)}
                className="text-xs text-[#22D3EE] hover:underline shrink-0 cursor-pointer"
              >
                Mark read
              </button>
            )}
          </div>
        ))}
        {notifications.length === 0 && (
          <p className="px-5 py-12 text-center text-xs text-[#64748B]">All caught up — no notifications yet.</p>
        )}
      </div>
    </div>
  );
}

// ================= SETTINGS & SYSTEM HEALTH =================
export function SettingsModule({
  settings,
  health,
  isOwner,
  isPending,
  onSave,
}: {
  settings: AgencySettingsItem;
  health: SystemHealth;
  isOwner: boolean;
  isPending: boolean;
  onSave: (s: Partial<AgencySettingsItem>) => void;
}) {
  const [form, setForm] = useState(settings);

  const checks = [
    { label: 'Supabase Client & Auth', ok: health.supabaseConfigured },
    { label: 'Supabase Service Role Key', ok: health.serviceRoleConfigured },
    { label: 'Resend Email Integration', ok: health.resendConfigured },
    { label: 'Gemini AI Lead Summary', ok: health.geminiConfigured },
  ];

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
      <form
        onSubmit={(e) => {
          e.preventDefault();
          onSave(form);
        }}
        className="lg:col-span-7 card-studio space-y-4"
      >
        <h2 className="text-base font-bold text-white">Company &amp; Invoice Settings</h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#94A3B8] mb-1">Company Name</label>
            <input value={form.company_name} onChange={(e) => setForm({ ...form, company_name: e.target.value })} className="form-input-custom text-sm py-2" />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#94A3B8] mb-1">Contact Email</label>
            <input type="email" value={form.contact_email} onChange={(e) => setForm({ ...form, contact_email: e.target.value })} className="form-input-custom text-sm py-2" />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#94A3B8] mb-1">Website URL</label>
            <input value={form.website_url} onChange={(e) => setForm({ ...form, website_url: e.target.value })} className="form-input-custom text-sm py-2" />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#94A3B8] mb-1">Invoice Prefix</label>
            <input value={form.invoice_prefix} onChange={(e) => setForm({ ...form, invoice_prefix: e.target.value })} className="form-input-custom text-sm py-2 font-mono" />
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#94A3B8] mb-1">Default Currency</label>
            <select value={form.currency} onChange={(e) => setForm({ ...form, currency: e.target.value })} className="form-input-custom text-sm py-2">
              <option value="INR">INR (₹)</option>
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
            </select>
          </div>
          <div>
            <label className="block text-[10px] font-mono uppercase text-[#94A3B8] mb-1">Default Tax Rate (%)</label>
            <input type="number" min={0} max={100} value={form.tax_rate} onChange={(e) => setForm({ ...form, tax_rate: Number(e.target.value) })} className="form-input-custom text-sm py-2" />
          </div>
        </div>
        <div>
          <label className="block text-[10px] font-mono uppercase text-[#94A3B8] mb-1">Address</label>
          <input value={form.address} onChange={(e) => setForm({ ...form, address: e.target.value })} className="form-input-custom text-sm py-2" />
        </div>
        <button type="submit" disabled={!isOwner || isPending} className="btn-primary text-xs py-2.5 px-5 disabled:opacity-50">
          {isOwner ? (isPending ? 'Saving...' : 'Save Settings') : 'Owner Only'}
        </button>
      </form>

      <div className="lg:col-span-5 space-y-5">
        <div className="card-studio space-y-3">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#34D399]" />
            <span>System Health</span>
          </h2>
          <div className="space-y-2.5">
            {checks.map((c) => (
              <div key={c.label} className="flex items-center justify-between text-xs bg-[#070B14] border border-white/[0.06] rounded-lg px-3.5 py-2.5">
                <span className="text-[#CBD5E1]">{c.label}</span>
                {c.ok ? (
                  <span className="inline-flex items-center gap-1 text-[#34D399] font-mono">
                    <CheckCircle2 className="w-3.5 h-3.5" /> Connected
                  </span>
                ) : (
                  <span className="inline-flex items-center gap-1 text-amber-300 font-mono">
                    <XCircle className="w-3.5 h-3.5" /> Missing
                  </span>
                )}
              </div>
            ))}
          </div>
          <p className="text-[11px] text-[#64748B] pt-1">
            Secret keys are never exposed to the browser. Owner: <strong className="text-white">{health.adminEmail}</strong>
          </p>
        </div>

        <div className="card-studio space-y-2.5">
          <h3 className="text-sm font-bold text-white">Security &amp; Password</h3>
          <p className="text-xs text-[#94A3B8]">Strict Email &amp; Password authentication with encrypted recovery flow.</p>
          <div className="flex flex-wrap gap-2 pt-1">
            <Link href="/auth/update-password" className="btn-primary text-xs py-2 px-4">
              Change Password
            </Link>
            <Link href="/auth/reset-password" className="btn-secondary text-xs py-2 px-4">
              Forgot Password
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
