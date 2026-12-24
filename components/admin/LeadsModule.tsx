'use client';

import React, { useState, useMemo } from 'react';
import {
  Search,
  Download,
  RotateCcw,
  LayoutGrid,
  Table2,
  UserPlus,
  Trash2,
  Plus,
  AlertTriangle,
} from 'lucide-react';
import type { LeadStatus } from '@/lib/supabase/types';
import { type LeadItem, PRIORITY_BADGE, STATUS_BADGE, formatDate } from './types';

interface LeadsModuleProps {
  leads: LeadItem[];
  isPending: boolean;
  onSelectLead: (lead: LeadItem) => void;
  onUpdateStatus: (leadId: string, newStatus: LeadStatus) => void;
  onBulkUpdateStatus: (ids: string[], newStatus: LeadStatus) => void;
  onConvertLead: (lead: LeadItem) => void;
  onDeleteLead: (leadId: string) => void;
  onOpenCreateLead: () => void;
}

const PIPELINE_COLUMNS: { status: LeadStatus; label: string; dot: string }[] = [
  { status: 'new', label: 'New', dot: 'bg-cyan-400' },
  { status: 'contacted', label: 'Contacted', dot: 'bg-sky-400' },
  { status: 'qualified', label: 'Qualified', dot: 'bg-indigo-400' },
  { status: 'proposal_sent', label: 'Proposal Sent', dot: 'bg-amber-400' },
  { status: 'won', label: 'Won', dot: 'bg-emerald-400' },
  { status: 'lost', label: 'Lost', dot: 'bg-rose-400' },
];

export default function LeadsModule({
  leads,
  isPending,
  onSelectLead,
  onUpdateStatus,
  onBulkUpdateStatus,
  onConvertLead,
  onDeleteLead,
  onOpenCreateLead,
}: LeadsModuleProps) {
  const [viewMode, setViewMode] = useState<'table' | 'kanban'>('table');
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [priorityFilter, setPriorityFilter] = useState('all');
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Duplicate email detection
  const duplicateEmails = useMemo(() => {
    const counts = new Map<string, number>();
    leads.forEach((l) => {
      const k = l.email.toLowerCase();
      counts.set(k, (counts.get(k) || 0) + 1);
    });
    return new Set([...counts.entries()].filter(([, c]) => c > 1).map(([k]) => k));
  }, [leads]);

  const filteredLeads = leads.filter((l) => {
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      l.full_name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      (l.company_name || '').toLowerCase().includes(q) ||
      l.project_description.toLowerCase().includes(q);
    return (
      matchesSearch &&
      (statusFilter === 'all' || l.status === statusFilter) &&
      (priorityFilter === 'all' || l.priority === priorityFilter)
    );
  });

  const hasFilters = searchTerm.trim() !== '' || statusFilter !== 'all' || priorityFilter !== 'all';

  const toggleSelect = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredLeads.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredLeads.map((l) => l.id));
    }
  };

  return (
    <div className="space-y-5">
      {/* Toolbar */}
      <div className="card-studio p-4 flex flex-col xl:flex-row xl:items-center gap-3">
        <div className="relative flex-1">
          <Search className="w-4 h-4 text-[#64748B] absolute left-3.5 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search name, email, company, or project brief..."
            className="form-input-custom pl-10 py-2 text-sm"
          />
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="form-input-custom py-2 text-xs w-36"
          >
            <option value="all">All Statuses</option>
            <option value="new">New</option>
            <option value="contacted">Contacted</option>
            <option value="qualified">Qualified</option>
            <option value="proposal_sent">Proposal Sent</option>
            <option value="won">Won</option>
            <option value="lost">Lost</option>
          </select>

          <select
            value={priorityFilter}
            onChange={(e) => setPriorityFilter(e.target.value)}
            className="form-input-custom py-2 text-xs w-36"
          >
            <option value="all">All Priorities</option>
            <option value="urgent">Urgent</option>
            <option value="high">High</option>
            <option value="medium">Medium</option>
            <option value="low">Low</option>
          </select>

          {hasFilters && (
            <button
              type="button"
              onClick={() => {
                setSearchTerm('');
                setStatusFilter('all');
                setPriorityFilter('all');
              }}
              className="btn-secondary py-2 px-3 text-xs"
            >
              <RotateCcw className="w-3.5 h-3.5" />
              <span>Reset</span>
            </button>
          )}

          {/* Table / Kanban toggle */}
          <div className="inline-flex rounded-lg bg-[#070B14] border border-white/[0.1] p-0.5">
            <button
              type="button"
              onClick={() => setViewMode('table')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                viewMode === 'table' ? 'bg-white/[0.1] text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <Table2 className="w-3.5 h-3.5" />
              <span>Table</span>
            </button>
            <button
              type="button"
              onClick={() => setViewMode('kanban')}
              className={`inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md text-xs font-medium cursor-pointer ${
                viewMode === 'kanban' ? 'bg-white/[0.1] text-white' : 'text-[#94A3B8] hover:text-white'
              }`}
            >
              <LayoutGrid className="w-3.5 h-3.5" />
              <span>Kanban</span>
            </button>
          </div>

          <a href="/api/leads/export" className="btn-secondary py-2 px-3 text-xs">
            <Download className="w-3.5 h-3.5" />
            <span>CSV</span>
          </a>

          <button type="button" onClick={onOpenCreateLead} className="btn-primary py-2 px-3.5 text-xs">
            <Plus className="w-3.5 h-3.5" />
            <span>Add Lead</span>
          </button>
        </div>
      </div>

      {/* Bulk Action Bar */}
      {viewMode === 'table' && selectedIds.length > 0 && (
        <div className="rounded-xl bg-[#06B6D4]/10 border border-[#06B6D4]/30 px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-xs">
          <span className="font-semibold text-[#67E8F9]">
            {selectedIds.length} lead(s) selected
          </span>
          <div className="flex flex-wrap items-center gap-2">
            {(['contacted', 'qualified', 'proposal_sent', 'won', 'lost'] as LeadStatus[]).map((st) => (
              <button
                key={st}
                type="button"
                disabled={isPending}
                onClick={() => {
                  onBulkUpdateStatus(selectedIds, st);
                  setSelectedIds([]);
                }}
                className="px-2.5 py-1 rounded-md bg-white/[0.06] hover:bg-white/[0.12] border border-white/[0.1] text-white capitalize cursor-pointer"
              >
                Mark {st.replace('_', ' ')}
              </button>
            ))}
            <button
              type="button"
              onClick={() => setSelectedIds([])}
              className="text-[#94A3B8] hover:text-white px-2 cursor-pointer"
            >
              Clear
            </button>
          </div>
        </div>
      )}

      {/* TABLE VIEW */}
      {viewMode === 'table' && (
        <div className="card-studio p-0 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead className="bg-[#05080F] border-b border-white/[0.07] text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                <tr>
                  <th className="px-4 py-3.5 w-10">
                    <input
                      type="checkbox"
                      checked={filteredLeads.length > 0 && selectedIds.length === filteredLeads.length}
                      onChange={toggleSelectAll}
                      className="accent-[#06B6D4] cursor-pointer"
                      aria-label="Select all leads"
                    />
                  </th>
                  <th className="px-4 py-3.5">Contact</th>
                  <th className="px-4 py-3.5">Service</th>
                  <th className="px-4 py-3.5">Score</th>
                  <th className="px-4 py-3.5">Priority</th>
                  <th className="px-4 py-3.5">Status</th>
                  <th className="px-4 py-3.5">Created</th>
                  <th className="px-4 py-3.5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/[0.06]">
                {filteredLeads.map((lead) => {
                  const isDup = duplicateEmails.has(lead.email.toLowerCase());
                  return (
                    <tr key={lead.id} className="hover:bg-white/[0.02]">
                      <td className="px-4 py-4">
                        <input
                          type="checkbox"
                          checked={selectedIds.includes(lead.id)}
                          onChange={() => toggleSelect(lead.id)}
                          className="accent-[#06B6D4] cursor-pointer"
                          aria-label={`Select ${lead.full_name}`}
                        />
                      </td>
                      <td className="px-4 py-4">
                        <div className="flex items-center gap-2">
                          <p className="font-semibold text-white">{lead.full_name}</p>
                          {isDup && (
                            <span
                              title="Duplicate email detected"
                              className="inline-flex items-center gap-1 text-[9px] font-mono uppercase px-1.5 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/30"
                            >
                              <AlertTriangle className="w-2.5 h-2.5" />
                              Dup
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-[#94A3B8]">{lead.email}</p>
                        {lead.company_name && (
                          <p className="text-[11px] text-[#64748B]">{lead.company_name}</p>
                        )}
                      </td>
                      <td className="px-4 py-4 text-xs text-[#CBD5E1]">
                        {(lead.service_interests || []).join(', ') || '—'}
                      </td>
                      <td className="px-4 py-4 font-mono text-xs text-white">{lead.score}/100</td>
                      <td className="px-4 py-4">
                        <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${PRIORITY_BADGE[lead.priority] || PRIORITY_BADGE.medium}`}>
                          {lead.priority}
                        </span>
                      </td>
                      <td className="px-4 py-4">
                        <select
                          value={lead.status}
                          disabled={isPending}
                          onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadStatus)}
                          className="bg-[#070B14] border border-white/[0.12] rounded-lg px-2.5 py-1 text-xs text-white cursor-pointer"
                        >
                          <option value="new">New</option>
                          <option value="contacted">Contacted</option>
                          <option value="qualified">Qualified</option>
                          <option value="proposal_sent">Proposal Sent</option>
                          <option value="won">Won</option>
                          <option value="lost">Lost</option>
                          <option value="disqualified">Disqualified</option>
                        </select>
                      </td>
                      <td className="px-4 py-4 text-xs font-mono text-[#64748B] whitespace-nowrap">
                        {formatDate(lead.created_at)}
                      </td>
                      <td className="px-4 py-4 text-right whitespace-nowrap space-x-1">
                        <button
                          type="button"
                          onClick={() => onSelectLead(lead)}
                          className="text-xs font-medium text-[#22D3EE] hover:underline px-2 py-1 cursor-pointer"
                        >
                          Manage
                        </button>
                        <button
                          type="button"
                          onClick={() => onConvertLead(lead)}
                          title="Convert to Client"
                          className="p-1.5 rounded-lg text-[#34D399] hover:bg-emerald-500/10 cursor-pointer"
                        >
                          <UserPlus className="w-4 h-4" />
                        </button>
                        <button
                          type="button"
                          onClick={() => onDeleteLead(lead.id)}
                          title="Delete Lead"
                          className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </td>
                    </tr>
                  );
                })}
                {filteredLeads.length === 0 && (
                  <tr>
                    <td colSpan={8} className="px-5 py-12 text-center text-xs text-[#64748B]">
                      No enquiries match your filters.
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* KANBAN PIPELINE VIEW */}
      {viewMode === 'kanban' && (
        <div className="overflow-x-auto pb-4">
          <div className="grid grid-flow-col auto-cols-[270px] gap-4">
            {PIPELINE_COLUMNS.map((col) => {
              const colLeads = filteredLeads.filter((l) => l.status === col.status);
              return (
                <div
                  key={col.status}
                  className="rounded-2xl bg-[#05080F] border border-white/[0.08] p-3 flex flex-col gap-3 min-h-[340px]"
                >
                  <div className="flex items-center justify-between px-1.5 py-1">
                    <span className="inline-flex items-center gap-2 text-xs font-bold text-white">
                      <span className={`w-2 h-2 rounded-full ${col.dot}`} />
                      {col.label}
                    </span>
                    <span className="text-[11px] font-mono text-[#64748B] bg-white/[0.05] px-2 py-0.5 rounded-full">
                      {colLeads.length}
                    </span>
                  </div>

                  <div className="space-y-2.5 flex-1">
                    {colLeads.map((lead) => (
                      <div
                        key={lead.id}
                        className="rounded-xl bg-[#0B1120] border border-white/[0.08] hover:border-[#06B6D4]/40 p-3.5 space-y-2.5 transition-colors"
                      >
                        <button
                          type="button"
                          onClick={() => onSelectLead(lead)}
                          className="w-full text-left cursor-pointer"
                        >
                          <p className="text-sm font-semibold text-white truncate">{lead.full_name}</p>
                          <p className="text-[11px] text-[#94A3B8] truncate">{lead.company_name || lead.email}</p>
                        </button>
                        <div className="flex items-center justify-between gap-2">
                          <span className={`text-[9px] font-mono uppercase px-2 py-0.5 rounded-full border ${STATUS_BADGE[lead.status] || STATUS_BADGE.new}`}>
                            {lead.score}/100
                          </span>
                          <select
                            value={lead.status}
                            disabled={isPending}
                            onChange={(e) => onUpdateStatus(lead.id, e.target.value as LeadStatus)}
                            className="bg-[#070B14] border border-white/[0.1] rounded px-1.5 py-0.5 text-[10px] text-[#CBD5E1] cursor-pointer"
                          >
                            {PIPELINE_COLUMNS.map((c) => (
                              <option key={c.status} value={c.status}>
                                {c.label}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    ))}
                    {colLeads.length === 0 && (
                      <div className="border border-dashed border-white/[0.08] rounded-xl p-4 text-center text-[11px] text-[#64748B]">
                        Empty
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
