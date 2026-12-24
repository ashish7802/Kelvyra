'use client';

import React from 'react';
import {
  Plus,
  Inbox,
  Users,
  Briefcase,
  Receipt,
  CheckSquare,
  TrendingUp,
  AlertCircle,
  ArrowRight,
  Clock,
} from 'lucide-react';
import type { CrmClient, CrmProject } from '@/actions/crm';
import {
  type ActivityItem,
  type AdminTab,
  type ExpenseItem,
  type InvoiceItem,
  type LeadItem,
  type TaskItem,
  STATUS_BADGE,
  formatDate,
  formatDateTime,
  formatMoney,
} from './types';

interface OverviewModuleProps {
  leads: LeadItem[];
  clients: CrmClient[];
  projects: CrmProject[];
  tasks: TaskItem[];
  invoices: InvoiceItem[];
  expenses: ExpenseItem[];
  activities: ActivityItem[];
  currency: string;
  onNavigate: (tab: AdminTab) => void;
  onSelectLead: (lead: LeadItem) => void;
  onQuickAction: (action: 'lead' | 'client' | 'project' | 'task' | 'invoice') => void;
}

export default function OverviewModule({
  leads,
  clients,
  projects,
  tasks,
  invoices,
  expenses,
  activities,
  currency,
  onNavigate,
  onSelectLead,
  onQuickAction,
}: OverviewModuleProps) {
  const newLeads = leads.filter((l) => l.status === 'new').length;
  const qualifiedLeads = leads.filter((l) => l.status === 'qualified' || l.status === 'proposal_sent').length;
  const wonLeads = leads.filter((l) => l.status === 'won').length;
  const conversionRate = leads.length > 0 ? ((wonLeads / leads.length) * 100).toFixed(1) : '0.0';
  const activeClients = clients.filter((c) => c.status === 'active').length;
  const activeProjects = projects.filter(
    (p) => p.status === 'in_progress' || p.status === 'review' || p.status === 'planned'
  ).length;

  const paidRevenue = invoices
    .filter((i) => i.status === 'paid')
    .reduce((sum, i) => sum + Number(i.total_amount || 0), 0);
  const outstandingAmount = invoices
    .filter((i) => i.status === 'sent' || i.status === 'overdue')
    .reduce((sum, i) => sum + Number(i.total_amount || 0), 0);
  const totalExpenses = expenses.reduce((sum, e) => sum + Number(e.amount || 0), 0);

  const todayStr = new Date().toISOString().slice(0, 10);
  const upcomingTasks = tasks
    .filter((t) => t.status !== 'done' && t.status !== 'cancelled')
    .slice(0, 5);
  const overdueCount = tasks.filter(
    (t) => t.status !== 'done' && t.status !== 'cancelled' && t.due_date && t.due_date < todayStr
  ).length;

  const kpis = [
    { label: 'Total Leads', value: leads.length.toString(), sub: `${newLeads} new enquiries`, icon: Inbox, accent: 'text-[#22D3EE]' },
    { label: 'Qualified Leads', value: qualifiedLeads.toString(), sub: 'Qualified & proposal', icon: TrendingUp, accent: 'text-indigo-300' },
    { label: 'Conversion Rate', value: `${conversionRate}%`, sub: `${wonLeads} won deals`, icon: TrendingUp, accent: 'text-[#34D399]' },
    { label: 'Active Clients', value: activeClients.toString(), sub: `${clients.length} total accounts`, icon: Users, accent: 'text-sky-300' },
    { label: 'Active Projects', value: activeProjects.toString(), sub: `${projects.length} total tracked`, icon: Briefcase, accent: 'text-[#22D3EE]' },
    { label: 'Revenue (Paid)', value: formatMoney(paidRevenue, currency), sub: `${invoices.filter((i) => i.status === 'paid').length} paid invoices`, icon: Receipt, accent: 'text-[#34D399]' },
    { label: 'Outstanding', value: formatMoney(outstandingAmount, currency), sub: 'Awaiting payment', icon: Clock, accent: 'text-amber-300' },
    { label: 'Expenses', value: formatMoney(totalExpenses, currency), sub: `${expenses.length} recorded entries`, icon: AlertCircle, accent: 'text-rose-300' },
  ];

  const maxFin = Math.max(paidRevenue, outstandingAmount, totalExpenses, 1);

  return (
    <div className="space-y-6">
      {/* Quick Actions Strip */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-[10px] font-mono uppercase tracking-widest text-[#64748B] mr-1">
          Quick Actions:
        </span>
        {([
          ['lead', 'Add Lead'],
          ['client', 'Add Client'],
          ['project', 'Create Project'],
          ['task', 'Add Task'],
          ['invoice', 'Create Invoice'],
        ] as const).map(([key, label]) => (
          <button
            key={key}
            type="button"
            onClick={() => onQuickAction(key)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-[#06B6D4]/12 border border-white/[0.08] hover:border-[#06B6D4]/30 text-xs font-medium text-[#E2E8F0] transition-colors cursor-pointer"
          >
            <Plus className="w-3.5 h-3.5 text-[#22D3EE]" />
            <span>{label}</span>
          </button>
        ))}
        <button
          type="button"
          onClick={() => onNavigate('analytics')}
          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] hover:bg-white/[0.08] border border-white/[0.08] text-xs font-medium text-[#94A3B8] hover:text-white transition-colors cursor-pointer"
        >
          <span>Reports</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* 8 KPI Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
        {kpis.map((kpi) => {
          const Icon = kpi.icon;
          return (
            <div key={kpi.label} className="card-studio p-5">
              <div className="flex items-center justify-between mb-2">
                <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                  {kpi.label}
                </span>
                <Icon className={`w-4 h-4 ${kpi.accent}`} />
              </div>
              <div className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                {kpi.value}
              </div>
              <p className="text-xs text-[#94A3B8] mt-1">{kpi.sub}</p>
            </div>
          );
        })}
      </div>

      {/* Charts Row: Revenue Summary + Lead Funnel */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-6 card-studio">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-bold text-white">Revenue &amp; Cashflow</h2>
              <p className="text-xs text-[#64748B]">Calculated strictly from real invoices &amp; expenses</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('finance')}
              className="text-xs text-[#22D3EE] hover:underline cursor-pointer"
            >
              Finance &rarr;
            </button>
          </div>
          {paidRevenue === 0 && outstandingAmount === 0 && totalExpenses === 0 ? (
            <div className="py-10 text-center border border-dashed border-white/[0.1] rounded-xl text-xs text-[#64748B]">
              No invoices or expenses recorded yet. Create your first invoice to view real revenue analytics.
            </div>
          ) : (
            <div className="space-y-4">
              {[
                { label: 'Paid Revenue', value: paidRevenue, color: 'from-emerald-500 to-cyan-500' },
                { label: 'Outstanding', value: outstandingAmount, color: 'from-amber-400 to-orange-500' },
                { label: 'Expenses', value: totalExpenses, color: 'from-rose-500 to-pink-500' },
              ].map((row) => (
                <div key={row.label}>
                  <div className="flex justify-between text-xs mb-1.5">
                    <span className="text-[#CBD5E1]">{row.label}</span>
                    <span className="font-mono text-white font-semibold">
                      {formatMoney(row.value, currency)}
                    </span>
                  </div>
                  <div className="h-3 rounded-full bg-white/[0.05] overflow-hidden">
                    <div
                      className={`h-full rounded-full bg-gradient-to-r ${row.color}`}
                      style={{ width: `${Math.round((row.value / maxFin) * 100)}%` }}
                    />
                  </div>
                </div>
              ))}
              <div className="pt-3 border-t border-white/[0.07] flex justify-between text-xs">
                <span className="text-[#94A3B8]">Net Profit (Paid − Expenses)</span>
                <span className={`font-mono font-bold ${paidRevenue - totalExpenses >= 0 ? 'text-[#34D399]' : 'text-rose-400'}`}>
                  {formatMoney(paidRevenue - totalExpenses, currency)}
                </span>
              </div>
            </div>
          )}
        </div>

        <div className="lg:col-span-6 card-studio">
          <div className="flex items-center justify-between mb-5">
            <div>
              <h2 className="text-sm font-bold text-white">Lead Conversion Funnel</h2>
              <p className="text-xs text-[#64748B]">Live status distribution across all enquiries</p>
            </div>
            <button
              type="button"
              onClick={() => onNavigate('leads')}
              className="text-xs text-[#22D3EE] hover:underline cursor-pointer"
            >
              CRM &rarr;
            </button>
          </div>
          {leads.length === 0 ? (
            <div className="py-10 text-center border border-dashed border-white/[0.1] rounded-xl text-xs text-[#64748B]">
              No enquiries recorded yet. Submissions from your website forms will populate this funnel automatically.
            </div>
          ) : (
            <div className="space-y-3">
              {(['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost'] as const).map((st) => {
                const count = leads.filter((l) => l.status === st).length;
                const pct = Math.round((count / leads.length) * 100);
                return (
                  <div key={st}>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="capitalize text-[#CBD5E1]">{st.replace('_', ' ')}</span>
                      <span className="font-mono text-[#94A3B8]">
                        {count} ({pct}%)
                      </span>
                    </div>
                    <div className="h-2 rounded-full bg-white/[0.05] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] to-[#10B981]"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          )}
        </div>
      </div>

      {/* Bottom Row: Recent Leads, Upcoming Tasks, Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <div className="lg:col-span-5 card-studio p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
            <h2 className="text-sm font-bold text-white">Recent Enquiries</h2>
            <button
              type="button"
              onClick={() => onNavigate('leads')}
              className="text-xs text-[#22D3EE] hover:underline cursor-pointer"
            >
              View all
            </button>
          </div>
          <div className="divide-y divide-white/[0.06]">
            {leads.slice(0, 5).map((lead) => (
              <button
                key={lead.id}
                type="button"
                onClick={() => {
                  onSelectLead(lead);
                  onNavigate('leads');
                }}
                className="w-full text-left px-5 py-3.5 hover:bg-white/[0.02] flex items-center justify-between gap-3 cursor-pointer"
              >
                <div className="min-w-0">
                  <p className="text-sm font-semibold text-white truncate">{lead.full_name}</p>
                  <p className="text-xs text-[#94A3B8] truncate">{lead.email}</p>
                </div>
                <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border shrink-0 ${STATUS_BADGE[lead.status] || STATUS_BADGE.new}`}>
                  {lead.status.replace('_', ' ')}
                </span>
              </button>
            ))}
            {leads.length === 0 && (
              <p className="px-5 py-8 text-xs text-[#64748B] text-center">No enquiries yet.</p>
            )}
          </div>
        </div>

        <div className="lg:col-span-4 card-studio p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.07] flex items-center justify-between">
            <h2 className="text-sm font-bold text-white flex items-center gap-2">
              <CheckSquare className="w-4 h-4 text-[#22D3EE]" />
              <span>Upcoming Tasks</span>
            </h2>
            {overdueCount > 0 && (
              <span className="text-[10px] font-mono px-2 py-0.5 rounded-full bg-rose-500/15 text-rose-300 border border-rose-500/30">
                {overdueCount} overdue
              </span>
            )}
          </div>
          <div className="divide-y divide-white/[0.06]">
            {upcomingTasks.map((t) => {
              const isOverdue = Boolean(t.due_date && t.due_date < todayStr);
              return (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => onNavigate('tasks')}
                  className="w-full text-left px-5 py-3.5 hover:bg-white/[0.02] cursor-pointer"
                >
                  <p className="text-sm font-medium text-white truncate">{t.title}</p>
                  <p className={`text-[11px] font-mono mt-0.5 ${isOverdue ? 'text-rose-400' : 'text-[#64748B]'}`}>
                    {t.due_date ? `Due ${formatDate(t.due_date)}` : 'No due date'}
                  </p>
                </button>
              );
            })}
            {upcomingTasks.length === 0 && (
              <p className="px-5 py-8 text-xs text-[#64748B] text-center">No pending tasks.</p>
            )}
          </div>
        </div>

        <div className="lg:col-span-3 card-studio p-0 overflow-hidden">
          <div className="px-5 py-4 border-b border-white/[0.07]">
            <h2 className="text-sm font-bold text-white">Recent Activity</h2>
          </div>
          <div className="divide-y divide-white/[0.06] max-h-[260px] overflow-y-auto">
            {activities.slice(0, 6).map((act) => (
              <div key={act.id} className="px-5 py-3 text-xs">
                <p className="text-[#CBD5E1] leading-snug">{act.description}</p>
                <p className="text-[10px] font-mono text-[#64748B] mt-1">{formatDateTime(act.created_at)}</p>
              </div>
            ))}
            {activities.length === 0 && (
              <p className="px-5 py-8 text-xs text-[#64748B] text-center">No activity logged yet.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
