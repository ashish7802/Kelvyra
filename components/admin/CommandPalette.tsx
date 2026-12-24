'use client';

import React, { useState, useEffect, useRef } from 'react';
import {
  Search,
  LayoutDashboard,
  Inbox,
  Users,
  Briefcase,
  CheckSquare,
  Receipt,
  BarChart3,
  MessageSquare,
  Layers,
  Shield,
  Bell,
  Settings,
  Plus,
  ArrowRight,
  X,
} from 'lucide-react';
import type { CrmClient, CrmProject } from '@/actions/crm';
import type { AdminTab, LeadItem } from './types';

interface CommandPaletteProps {
  open: boolean;
  onClose: () => void;
  onNavigate: (tab: AdminTab) => void;
  onQuickAction: (action: 'lead' | 'client' | 'project' | 'task' | 'invoice') => void;
  onSelectLead: (lead: LeadItem) => void;
  leads: LeadItem[];
  clients: CrmClient[];
  projects: CrmProject[];
}

const NAV_ITEMS: { tab: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[] = [
  { tab: 'overview', label: 'Overview', icon: LayoutDashboard },
  { tab: 'leads', label: 'CRM — Enquiries & Leads', icon: Inbox },
  { tab: 'clients', label: 'Clients', icon: Users },
  { tab: 'projects', label: 'Projects', icon: Briefcase },
  { tab: 'tasks', label: 'Tasks & Follow-ups', icon: CheckSquare },
  { tab: 'finance', label: 'Finance & Invoices', icon: Receipt },
  { tab: 'analytics', label: 'Analytics & Reports', icon: BarChart3 },
  { tab: 'communications', label: 'Communications', icon: MessageSquare },
  { tab: 'portfolio', label: 'Portfolio Showcases', icon: Layers },
  { tab: 'team', label: 'Team & Access', icon: Shield },
  { tab: 'notifications', label: 'Notifications', icon: Bell },
  { tab: 'settings', label: 'Settings & Health', icon: Settings },
];

export default function CommandPalette({
  open,
  onClose,
  onNavigate,
  onQuickAction,
  onSelectLead,
  leads,
  clients,
  projects,
}: CommandPaletteProps) {
  const [query, setQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) {
      setQuery('');
      setTimeout(() => inputRef.current?.focus(), 40);
    }
  }, [open]);

  if (!open) return null;

  const q = query.trim().toLowerCase();

  const matchingNav = NAV_ITEMS.filter((i) => !q || i.label.toLowerCase().includes(q));
  const matchingLeads = q
    ? leads
        .filter(
          (l) =>
            l.full_name.toLowerCase().includes(q) ||
            l.email.toLowerCase().includes(q) ||
            (l.company_name || '').toLowerCase().includes(q)
        )
        .slice(0, 5)
    : [];
  const matchingClients = q
    ? clients
        .filter(
          (c) =>
            c.full_name.toLowerCase().includes(q) ||
            c.email.toLowerCase().includes(q) ||
            (c.company_name || '').toLowerCase().includes(q)
        )
        .slice(0, 4)
    : [];
  const matchingProjects = q
    ? projects.filter((p) => p.title.toLowerCase().includes(q)).slice(0, 4)
    : [];

  return (
    <div
      className="fixed inset-0 z-[90] bg-black/70 backdrop-blur-sm flex items-start justify-center pt-[12vh] px-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="w-full max-w-xl bg-[#0B1120] border border-white/[0.14] rounded-2xl shadow-2xl overflow-hidden">
        <div className="flex items-center gap-3 px-4 py-3.5 border-b border-white/[0.08]">
          <Search className="w-4 h-4 text-[#22D3EE] shrink-0" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search leads, clients, projects, or jump to a module..."
            className="flex-1 bg-transparent text-sm text-white placeholder-[#64748B] focus:outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close command palette"
            className="p-1 text-[#64748B] hover:text-white cursor-pointer"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        <div className="max-h-[60vh] overflow-y-auto p-2 space-y-3">
          {/* Quick Create */}
          {!q && (
            <div>
              <p className="px-3 py-1.5 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                Quick Create
              </p>
              <div className="grid grid-cols-2 sm:grid-cols-5 gap-1.5 px-2 pb-1">
                {(['lead', 'client', 'project', 'task', 'invoice'] as const).map((act) => (
                  <button
                    key={act}
                    type="button"
                    onClick={() => {
                      onQuickAction(act);
                      onClose();
                    }}
                    className="flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-lg bg-white/[0.04] hover:bg-[#06B6D4]/15 border border-white/[0.07] hover:border-[#06B6D4]/30 text-xs font-medium text-[#E2E8F0] capitalize cursor-pointer transition-colors"
                  >
                    <Plus className="w-3 h-3 text-[#22D3EE]" />
                    <span>{act}</span>
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* Leads matches */}
          {matchingLeads.length > 0 && (
            <div>
              <p className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                Leads
              </p>
              {matchingLeads.map((l) => (
                <button
                  key={l.id}
                  type="button"
                  onClick={() => {
                    onSelectLead(l);
                    onNavigate('leads');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.05] text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{l.full_name}</p>
                    <p className="text-xs text-[#94A3B8] truncate">{l.email}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                </button>
              ))}
            </div>
          )}

          {/* Clients matches */}
          {matchingClients.length > 0 && (
            <div>
              <p className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                Clients
              </p>
              {matchingClients.map((c) => (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => {
                    onNavigate('clients');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.05] text-left cursor-pointer"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-medium text-white truncate">{c.full_name}</p>
                    <p className="text-xs text-[#94A3B8] truncate">{c.company_name || c.email}</p>
                  </div>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                </button>
              ))}
            </div>
          )}

          {/* Projects matches */}
          {matchingProjects.length > 0 && (
            <div>
              <p className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
                Projects
              </p>
              {matchingProjects.map((p) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    onNavigate('projects');
                    onClose();
                  }}
                  className="w-full flex items-center justify-between px-3 py-2 rounded-lg hover:bg-white/[0.05] text-left cursor-pointer"
                >
                  <span className="text-sm font-medium text-white truncate">{p.title}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-[#64748B] shrink-0" />
                </button>
              ))}
            </div>
          )}

          {/* Navigation */}
          <div>
            <p className="px-3 py-1 text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
              Navigate
            </p>
            <div className="space-y-0.5">
              {matchingNav.map((item) => {
                const Icon = item.icon;
                return (
                  <button
                    key={item.tab}
                    type="button"
                    onClick={() => {
                      onNavigate(item.tab);
                      onClose();
                    }}
                    className="w-full flex items-center gap-3 px-3 py-2 rounded-lg hover:bg-white/[0.05] text-sm text-[#CBD5E1] hover:text-white cursor-pointer transition-colors"
                  >
                    <Icon className="w-4 h-4 text-[#64748B]" />
                    <span>{item.label}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>

        <div className="px-4 py-2.5 bg-[#070B14] border-t border-white/[0.07] flex items-center justify-between text-[10px] font-mono text-[#64748B]">
          <span>Press ESC to close</span>
          <span>Kelvyra Command Center</span>
        </div>
      </div>
    </div>
  );
}
