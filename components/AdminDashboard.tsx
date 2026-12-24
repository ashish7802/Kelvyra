'use client';

import React, { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
  LayoutDashboard,
  Inbox,
  Users,
  Briefcase,
  Layers,
  ShieldCheck,
  Search,
  Download,
  LogOut,
  Plus,
  Trash2,
  Edit3,
  X,
  ExternalLink,
  MessageSquare,
  Sparkles,
  UserPlus,
  Menu,
  AlertTriangle,
  KeyRound,
  CheckCircle2,
  Mail,
  Globe,
  Phone,
  Calendar,
  RotateCcw,
} from 'lucide-react';
import { createClientBrowser } from '@/lib/supabase/client';
import { updateLeadStatusAction, addLeadNoteAction } from '@/actions/admin-leads';
import {
  deleteLeadAction,
  convertLeadToClientAction,
  upsertClientAction,
  deleteClientAction,
  upsertClientProjectAction,
  deleteClientProjectAction,
  type CrmClient,
  type CrmProject,
  type ClientStatus,
  type ClientProjectStatus,
  type ClientProjectCategory,
} from '@/actions/crm';
import { upsertPortfolioProject, deletePortfolioProject } from '@/actions/portfolio';
import type { LeadStatus, LeadPriority } from '@/lib/supabase/types';
import type { VerifiedProject } from '@/lib/config/site';

interface LeadItem {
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
  status: LeadStatus;
  score: number;
  priority: LeadPriority;
  scoring_reasons?: string[];
  ai_summary?: string | null;
  created_at: string;
}

interface ActivityItem {
  id: string;
  lead_id: string;
  activity_type: string;
  description: string;
  created_at: string;
}

interface NoteItem {
  id: string;
  lead_id: string;
  note: string;
  created_by: string;
  created_at: string;
}

interface AdminDashboardProps {
  initialLeads: LeadItem[];
  initialProjects: VerifiedProject[];
  initialClients?: CrmClient[];
  initialCrmProjects?: CrmProject[];
  adminEmail: string;
  adminRole?: string;
  isDemoMode: boolean;
  serviceRoleMissing?: boolean;
  initialActivities?: ActivityItem[];
  initialNotes?: NoteItem[];
}

type TabKey = 'overview' | 'leads' | 'clients' | 'projects' | 'portfolio' | 'security';

const STATUS_BADGE: Record<string, string> = {
  new: 'bg-cyan-500/15 text-cyan-300 border-cyan-500/30',
  contacted: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  qualified: 'bg-indigo-500/15 text-indigo-300 border-indigo-500/30',
  proposal_sent: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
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
};

const PRIORITY_BADGE: Record<string, string> = {
  urgent: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
  high: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
  medium: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
  low: 'bg-slate-500/15 text-slate-400 border-slate-500/30',
};

const formatDateTime = (iso?: string) => {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleString('en-IN', {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
};

const LABEL_CLS =
  'block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5';

export default function AdminDashboard({
  initialLeads,
  initialProjects,
  initialClients = [],
  initialCrmProjects = [],
  adminEmail,
  adminRole = 'owner',
  isDemoMode,
  serviceRoleMissing = false,
  initialActivities = [],
  initialNotes = [],
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<TabKey>('overview');
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  // Leads state
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');
  const [notes, setNotes] = useState<NoteItem[]>(initialNotes);
  const [newNoteText, setNewNoteText] = useState('');
  const [activities, setActivities] = useState<ActivityItem[]>(initialActivities);

  // Clients state
  const [clients, setClients] = useState<CrmClient[]>(initialClients);
  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientForm, setClientForm] = useState<Partial<CrmClient>>({});

  // CRM Projects state
  const [crmProjects, setCrmProjects] = useState<CrmProject[]>(initialCrmProjects);
  const [crmProjectModalOpen, setCrmProjectModalOpen] = useState(false);
  const [crmProjectForm, setCrmProjectForm] = useState<Partial<CrmProject>>({});

  // Portfolio state
  const [portfolio, setPortfolio] = useState<VerifiedProject[]>(initialProjects);
  const [portfolioModalOpen, setPortfolioModalOpen] = useState(false);
  const [portfolioForm, setPortfolioForm] = useState<Partial<VerifiedProject>>({});
  const [deliverablesInput, setDeliverablesInput] = useState('');
  const [techInput, setTechInput] = useState('');

  const anyOverlayOpen = Boolean(
    mobileNavOpen || selectedLead || clientModalOpen || crmProjectModalOpen || portfolioModalOpen
  );

  // Close modals/drawer with Escape key + lock background scroll
  useEffect(() => {
    if (!anyOverlayOpen) return;

    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileNavOpen(false);
        setSelectedLead(null);
        setClientModalOpen(false);
        setCrmProjectModalOpen(false);
        setPortfolioModalOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [anyOverlayOpen]);

  const hasActiveFilters =
    searchTerm.trim() !== '' || statusFilter !== 'all' || priorityFilter !== 'all';

  const openPortfolioModal = (item?: VerifiedProject) => {
    const base: Partial<VerifiedProject> = item || {
      published: true,
      featured: false,
      projectType: 'Reference Architecture',
    };
    setPortfolioForm(base);
    setDeliverablesInput((base.deliverables || []).join('\n'));
    setTechInput((base.technologies || []).join(', '));
    setPortfolioModalOpen(true);
  };

  const notify = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  const handleSignOut = async () => {
    const supabase = createClientBrowser();
    if (supabase) {
      await supabase.auth.signOut();
    }
    router.push('/admin/login');
    router.refresh();
  };

  // Filtered leads
  const filteredLeads = leads.filter((l) => {
    const q = searchTerm.trim().toLowerCase();
    const matchesSearch =
      !q ||
      l.full_name.toLowerCase().includes(q) ||
      l.email.toLowerCase().includes(q) ||
      (l.company_name && l.company_name.toLowerCase().includes(q)) ||
      l.project_description.toLowerCase().includes(q);
    return (
      matchesSearch &&
      (statusFilter === 'all' || l.status === statusFilter) &&
      (priorityFilter === 'all' || l.priority === priorityFilter)
    );
  });

  // KPI metrics
  const newLeadsCount = leads.filter((l) => l.status === 'new').length;
  const wonLeadsCount = leads.filter((l) => l.status === 'won').length;
  const activeClientsCount = clients.filter((c) => c.status === 'active').length;
  const activeProjectsCount = crmProjects.filter(
    (p) => p.status === 'in_progress' || p.status === 'review' || p.status === 'planned'
  ).length;

  // Lead handlers
  const handleLeadStatus = (leadId: string, newStatus: LeadStatus) => {
    startTransition(async () => {
      const res = await updateLeadStatusAction(leadId, newStatus);
      if (res.success) {
        setLeads((prev) => prev.map((l) => (l.id === leadId ? { ...l, status: newStatus } : l)));
        setSelectedLead((prev) => (prev && prev.id === leadId ? { ...prev, status: newStatus } : prev));
        setActivities((prev) => [
          {
            id: `act-${Date.now()}`,
            lead_id: leadId,
            activity_type: 'status_change',
            description: `Status updated to "${newStatus}" by ${adminEmail}.`,
            created_at: new Date().toISOString(),
          },
          ...prev,
        ]);
        notify('ok', `Lead status updated to ${newStatus.replace('_', ' ')}`);
      } else {
        notify('err', res.message || 'Failed to update status.');
      }
    });
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteText.trim()) return;
    const text = newNoteText.trim();
    startTransition(async () => {
      const res = await addLeadNoteAction(selectedLead.id, text);
      if (res.success) {
        setNotes((prev) => [
          {
            id: `note-${Date.now()}`,
            lead_id: selectedLead.id,
            note: text,
            created_by: adminEmail,
            created_at: new Date().toISOString(),
          },
          ...prev,
        ]);
        setNewNoteText('');
        notify('ok', 'Internal note saved.');
      } else {
        notify('err', res.message || 'Unable to save note.');
      }
    });
  };

  const handleDeleteLead = (leadId: string) => {
    if (!confirm('Delete this enquiry permanently?')) return;
    startTransition(async () => {
      const res = await deleteLeadAction(leadId);
      if (res.success) {
        setLeads((prev) => prev.filter((l) => l.id !== leadId));
        if (selectedLead?.id === leadId) setSelectedLead(null);
        notify('ok', res.message);
      } else {
        notify('err', res.message);
      }
    });
  };

  const handleConvertLead = (lead: LeadItem) => {
    startTransition(async () => {
      const res = await convertLeadToClientAction(lead);
      if (res.success && res.client) {
        setClients((prev) => [res.client!, ...prev]);
        setLeads((prev) => prev.map((l) => (l.id === lead.id ? { ...l, status: 'won' } : l)));
        setSelectedLead((prev) => (prev && prev.id === lead.id ? { ...prev, status: 'won' } : prev));
        notify('ok', res.message);
      } else {
        notify('err', res.message);
      }
    });
  };

  // Client handlers
  const handleSaveClient = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await upsertClientAction({
        id: clientForm.id,
        full_name: clientForm.full_name || '',
        email: clientForm.email || '',
        phone: clientForm.phone || null,
        company_name: clientForm.company_name || null,
        website_url: clientForm.website_url || null,
        status: (clientForm.status || 'active') as ClientStatus,
        notes: clientForm.notes || null,
      });
      if (res.success && res.client) {
        setClients((prev) => {
          const exists = prev.some((c) => c.id === res.client!.id);
          return exists
            ? prev.map((c) => (c.id === res.client!.id ? res.client! : c))
            : [res.client!, ...prev];
        });
        setClientModalOpen(false);
        setClientForm({});
        notify('ok', res.message);
      } else {
        notify('err', res.message);
      }
    });
  };

  const handleDeleteClient = (id: string) => {
    if (!confirm('Delete this client record?')) return;
    startTransition(async () => {
      const res = await deleteClientAction(id);
      if (res.success) {
        setClients((prev) => prev.filter((c) => c.id !== id));
        notify('ok', res.message);
      } else {
        notify('err', res.message);
      }
    });
  };

  // CRM Project handlers
  const handleSaveCrmProject = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await upsertClientProjectAction({
        id: crmProjectForm.id,
        client_id: crmProjectForm.client_id || null,
        title: crmProjectForm.title || '',
        category: (crmProjectForm.category || 'web-development') as ClientProjectCategory,
        status: (crmProjectForm.status || 'planned') as ClientProjectStatus,
        budget: crmProjectForm.budget || null,
        deadline: crmProjectForm.deadline || null,
        progress: Number(crmProjectForm.progress ?? 0),
        summary: crmProjectForm.summary || null,
      });
      if (res.success && res.project) {
        setCrmProjects((prev) => {
          const exists = prev.some((p) => p.id === res.project!.id);
          return exists
            ? prev.map((p) => (p.id === res.project!.id ? res.project! : p))
            : [res.project!, ...prev];
        });
        setCrmProjectModalOpen(false);
        setCrmProjectForm({});
        notify('ok', res.message);
      } else {
        notify('err', res.message);
      }
    });
  };

  const handleDeleteCrmProject = (id: string) => {
    if (!confirm('Delete this project?')) return;
    startTransition(async () => {
      const res = await deleteClientProjectAction(id);
      if (res.success) {
        setCrmProjects((prev) => prev.filter((p) => p.id !== id));
        notify('ok', res.message);
      } else {
        notify('err', res.message);
      }
    });
  };

  // Portfolio handlers
  const handleSavePortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const payload = {
        id: portfolioForm.id || `proj-${Date.now()}`,
        slug:
          portfolioForm.slug ||
          (portfolioForm.title || 'project')
            .toLowerCase()
            .replace(/[^a-z0-9]+/g, '-'),
        title: portfolioForm.title || 'Untitled Project',
        category: portfolioForm.category || 'Web Engineering',
        project_type: portfolioForm.projectType || 'Reference Architecture',
        summary: portfolioForm.summary || '',
        challenge: portfolioForm.challenge || '',
        solution: portfolioForm.solution || '',
        deliverables: deliverablesInput
          .split('\n')
          .map((s) => s.trim())
          .filter(Boolean),
        technologies: techInput
          .split(',')
          .map((s) => s.trim())
          .filter(Boolean),
        featured: Boolean(portfolioForm.featured),
        published: portfolioForm.published ?? true,
        live_url: portfolioForm.liveUrl || undefined,
      };
      const res = await upsertPortfolioProject(payload);
      if (res.success) {
        const mapped: VerifiedProject = {
          id: payload.id,
          slug: payload.slug,
          title: payload.title,
          category: payload.category,
          projectType: payload.project_type,
          summary: payload.summary,
          challenge: payload.challenge,
          solution: payload.solution,
          deliverables: payload.deliverables,
          technologies: payload.technologies,
          featured: payload.featured,
          published: payload.published,
          liveUrl: payload.live_url,
        };
        setPortfolio((prev) => {
          const exists = prev.some((p) => p.id === mapped.id);
          return exists ? prev.map((p) => (p.id === mapped.id ? mapped : p)) : [mapped, ...prev];
        });
        setPortfolioModalOpen(false);
        setPortfolioForm({});
        notify('ok', 'Portfolio showcase saved.');
      } else {
        notify('err', res.message || 'Unable to save portfolio project.');
      }
    });
  };

  const handleDeletePortfolio = (id: string) => {
    if (!confirm('Remove this showcase item?')) return;
    startTransition(async () => {
      const res = await deletePortfolioProject(id);
      if (res.success) {
        setPortfolio((prev) => prev.filter((p) => p.id !== id));
        notify('ok', 'Portfolio item removed.');
      } else {
        notify('err', res.message || 'Unable to delete item.');
      }
    });
  };

  const navItems: { key: TabKey; label: string; icon: React.ComponentType<{ className?: string }>; count?: number }[] = [
    { key: 'overview', label: 'Overview', icon: LayoutDashboard },
    { key: 'leads', label: 'Enquiries & Leads', icon: Inbox, count: leads.length },
    { key: 'clients', label: 'Clients', icon: Users, count: clients.length },
    { key: 'projects', label: 'Projects', icon: Briefcase, count: crmProjects.length },
    { key: 'portfolio', label: 'Portfolio', icon: Layers, count: portfolio.length },
    { key: 'security', label: 'Security & Access', icon: ShieldCheck },
  ];

  const getClientName = (clientId?: string | null) => {
    if (!clientId) return 'Internal / Unassigned';
    return clients.find((c) => c.id === clientId)?.full_name || 'Client';
  };

  const renderSidebar = () => (
    <div className="flex flex-col h-full">
      <div className="px-5 py-5 border-b border-white/[0.07] flex items-center justify-between gap-2">
        <Link href="/" className="inline-flex flex-col leading-none">
          <span className="font-[family-name:var(--font-display)] font-extrabold text-xl tracking-[-0.04em] bg-gradient-to-b from-white to-[#CBD5E1] bg-clip-text text-transparent">
            Kelvyra<span className="text-[#22D3EE]">.</span>
          </span>
          <span className="font-mono text-[8px] tracking-[0.38em] uppercase text-[#64748B] mt-1">
            Admin Console
          </span>
        </Link>
        <button
          type="button"
          onClick={() => setMobileNavOpen(false)}
          aria-label="Close navigation"
          className="lg:hidden p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      <nav className="flex-1 px-3 py-5 space-y-1">
        {navItems.map((item) => {
          const Icon = item.icon;
          const active = activeTab === item.key;
          return (
            <button
              key={item.key}
              type="button"
              onClick={() => {
                setActiveTab(item.key);
                setMobileNavOpen(false);
              }}
              className={`w-full flex items-center justify-between gap-3 px-3.5 py-2.5 rounded-xl text-sm font-medium transition-all cursor-pointer ${
                active
                  ? 'bg-[#06B6D4]/12 text-[#22D3EE] border border-[#06B6D4]/25'
                  : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.04] border border-transparent'
              }`}
            >
              <span className="flex items-center gap-2.5">
                <Icon className="w-4 h-4 shrink-0" />
                <span>{item.label}</span>
              </span>
              {typeof item.count === 'number' && (
                <span className="text-[11px] font-mono px-2 py-0.5 rounded-full bg-white/[0.05] text-[#CBD5E1]">
                  {item.count}
                </span>
              )}
            </button>
          );
        })}
      </nav>

      <div className="p-4 border-t border-white/[0.07] space-y-3">
        <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2.5">
          <p className="text-xs font-semibold text-white truncate">{adminEmail}</p>
          <p className="text-[10px] font-mono uppercase tracking-wider text-[#34D399] mt-0.5">
            Role: {adminRole}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Link
            href="/"
            className="flex-1 btn-secondary text-xs py-2 px-3 justify-center"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>Site</span>
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium py-2 px-3 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/25 cursor-pointer transition-colors"
          >
            <LogOut className="w-3.5 h-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen bg-[#070B14] text-[#F8FAFC] flex">
      {/* Desktop Sidebar */}
      <aside className="hidden lg:block w-64 shrink-0 bg-[#05080F] border-r border-white/[0.07] sticky top-0 h-screen">
        {renderSidebar()}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-50 flex">
          <div className="w-72 bg-[#05080F] border-r border-white/[0.08] h-full shadow-2xl">
            {renderSidebar()}
          </div>
          <div
            className="flex-1 bg-black/60 backdrop-blur-sm"
            onClick={() => setMobileNavOpen(false)}
          />
        </div>
      )}

      {/* Main Content */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Bar */}
        <header className="sticky top-0 z-30 bg-[#070B14]/90 backdrop-blur-xl border-b border-white/[0.07] px-4 sm:px-8 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-lg bg-white/[0.04] border border-white/[0.08] text-[#CBD5E1]"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div>
              <h1 className="text-base sm:text-lg font-bold text-white capitalize">
                {navItems.find((n) => n.key === activeTab)?.label}
              </h1>
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            {activeTab === 'leads' && (
              <a
                href="/api/leads/export"
                className="btn-secondary text-xs py-2 px-3.5"
              >
                <Download className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">Export CSV</span>
              </a>
            )}
            {activeTab === 'clients' && (
              <button
                type="button"
                onClick={() => {
                  setClientForm({ status: 'active' });
                  setClientModalOpen(true);
                }}
                className="btn-primary text-xs py-2 px-3.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Client</span>
              </button>
            )}
            {activeTab === 'projects' && (
              <button
                type="button"
                onClick={() => {
                  setCrmProjectForm({ category: 'web-development', status: 'planned', progress: 0 });
                  setCrmProjectModalOpen(true);
                }}
                className="btn-primary text-xs py-2 px-3.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Project</span>
              </button>
            )}
            {activeTab === 'portfolio' && (
              <button
                type="button"
                onClick={() => openPortfolioModal()}
                className="btn-primary text-xs py-2 px-3.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Showcase</span>
              </button>
            )}
          </div>
        </header>

        {/* Body */}
        <main className="p-4 sm:p-8 flex-1 space-y-6">
          {/* Toast */}
          {toast && (
            <div
              role="status"
              className={`fixed bottom-5 right-5 z-[80] px-4 py-3 rounded-xl text-xs font-medium border shadow-2xl flex items-center gap-3 max-w-sm ${
                toast.type === 'ok'
                  ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200'
                  : 'bg-rose-950/95 border-rose-500/40 text-rose-200'
              }`}
            >
              <span>{toast.text}</span>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="opacity-70 hover:opacity-100 cursor-pointer shrink-0"
              >
                <X className="w-3.5 h-3.5" />
              </button>
            </div>
          )}

          {/* Setup Warnings */}
          {serviceRoleMissing && (
            <div className="rounded-xl bg-amber-950/35 border border-amber-500/30 p-4 flex items-start gap-3 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <div>
                <p className="font-semibold text-amber-100">Database Service Role Key Missing</p>
                <p className="mt-0.5 text-amber-200/80">
                  Add <code className="font-mono bg-black/30 px-1.5 py-0.5 rounded">SUPABASE_SERVICE_ROLE_KEY</code> to <code className="font-mono bg-black/30 px-1.5 py-0.5 rounded">.env.local</code> and Vercel to read/write live enquiries, clients, and projects.
                </p>
              </div>
            </div>
          )}
          {isDemoMode && (
            <div className="rounded-xl bg-cyan-950/35 border border-cyan-500/30 p-4 text-xs text-cyan-200">
              Preview mode active — Supabase credentials are not configured. Changes are held in memory.
            </div>
          )}

          {/* TAB: OVERVIEW */}
          {activeTab === 'overview' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                <div className="card-studio p-5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    Total Enquiries
                  </span>
                  <div className="text-3xl font-extrabold text-white mt-2">{leads.length}</div>
                  <p className="text-xs text-[#22D3EE] mt-1">{newLeadsCount} new awaiting review</p>
                </div>
                <div className="card-studio p-5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    Won Leads
                  </span>
                  <div className="text-3xl font-extrabold text-white mt-2">{wonLeadsCount}</div>
                  <p className="text-xs text-[#34D399] mt-1">
                    {leads.length > 0 ? `${((wonLeadsCount / leads.length) * 100).toFixed(1)}% conversion` : 'No data yet'}
                  </p>
                </div>
                <div className="card-studio p-5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    Active Clients
                  </span>
                  <div className="text-3xl font-extrabold text-white mt-2">{activeClientsCount}</div>
                  <p className="text-xs text-[#94A3B8] mt-1">{clients.length} total records</p>
                </div>
                <div className="card-studio p-5">
                  <span className="text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                    Active Projects
                  </span>
                  <div className="text-3xl font-extrabold text-white mt-2">{activeProjectsCount}</div>
                  <p className="text-xs text-[#94A3B8] mt-1">{crmProjects.length} total tracked</p>
                </div>
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                {/* Recent Enquiries */}
                <div className="lg:col-span-7 card-studio p-0 overflow-hidden">
                  <div className="px-6 py-4 border-b border-white/[0.07] flex items-center justify-between">
                    <h2 className="text-sm font-bold text-white">Recent Enquiries</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('leads')}
                      className="text-xs font-medium text-[#22D3EE] hover:underline cursor-pointer"
                    >
                      View all &rarr;
                    </button>
                  </div>
                  <div className="divide-y divide-white/[0.06]">
                    {leads.slice(0, 5).map((lead) => (
                      <button
                        key={lead.id}
                        type="button"
                        onClick={() => {
                          setSelectedLead(lead);
                          setActiveTab('leads');
                        }}
                        className="w-full text-left px-6 py-4 hover:bg-white/[0.02] flex items-center justify-between gap-4 cursor-pointer"
                      >
                        <div className="min-w-0">
                          <p className="text-sm font-semibold text-white truncate">{lead.full_name}</p>
                          <p className="text-xs text-[#94A3B8] truncate">{lead.email}</p>
                        </div>
                        <span
                          className={`text-[10px] font-mono uppercase px-2.5 py-1 rounded-full border shrink-0 ${
                            STATUS_BADGE[lead.status] || STATUS_BADGE.new
                          }`}
                        >
                          {lead.status.replace('_', ' ')}
                        </span>
                      </button>
                    ))}
                    {leads.length === 0 && (
                      <p className="px-6 py-10 text-xs text-[#64748B] text-center">
                        No enquiries yet. Submissions from Contact &amp; Start a Project forms appear here automatically.
                      </p>
                    )}
                  </div>
                </div>

                {/* Pipeline Breakdown */}
                <div className="lg:col-span-5 card-studio">
                  <h2 className="text-sm font-bold text-white mb-5">Pipeline Breakdown</h2>
                  <div className="space-y-4">
                    {(['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost'] as LeadStatus[]).map((st) => {
                      const count = leads.filter((l) => l.status === st).length;
                      const pct = leads.length > 0 ? Math.round((count / leads.length) * 100) : 0;
                      return (
                        <div key={st}>
                          <div className="flex justify-between text-xs mb-1.5">
                            <span className="capitalize text-[#CBD5E1]">{st.replace('_', ' ')}</span>
                            <span className="font-mono text-[#64748B]">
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
                </div>
              </div>
            </div>
          )}

          {/* TAB: ENQUIRIES & LEADS */}
          {activeTab === 'leads' && (
            <div className="space-y-5">
              <div className="card-studio p-4 flex flex-col md:flex-row gap-3">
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
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="form-input-custom py-2 text-sm md:w-44"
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
                  className="form-input-custom py-2 text-sm md:w-40"
                >
                  <option value="all">All Priorities</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
                {hasActiveFilters && (
                  <button
                    type="button"
                    onClick={() => {
                      setSearchTerm('');
                      setStatusFilter('all');
                      setPriorityFilter('all');
                    }}
                    className="btn-secondary py-2 px-3 text-xs shrink-0"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                )}
              </div>

              <div className="card-studio p-0 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left text-sm">
                    <thead className="bg-[#05080F] border-b border-white/[0.07] text-[11px] font-mono uppercase tracking-wider text-[#64748B]">
                      <tr>
                        <th className="px-5 py-3.5">Contact</th>
                        <th className="px-5 py-3.5">Service</th>
                        <th className="px-5 py-3.5">Score</th>
                        <th className="px-5 py-3.5">Priority</th>
                        <th className="px-5 py-3.5">Status</th>
                        <th className="px-5 py-3.5 text-right">Actions</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/[0.06]">
                      {filteredLeads.map((lead) => (
                        <tr key={lead.id} className="hover:bg-white/[0.02]">
                          <td className="px-5 py-4">
                            <p className="font-semibold text-white">{lead.full_name}</p>
                            <p className="text-xs text-[#94A3B8]">{lead.email}</p>
                            {lead.company_name && (
                              <p className="text-[11px] text-[#64748B]">{lead.company_name}</p>
                            )}
                          </td>
                          <td className="px-5 py-4 text-xs text-[#CBD5E1]">
                            {(lead.service_interests || []).join(', ')}
                          </td>
                          <td className="px-5 py-4 font-mono text-xs text-white">
                            {lead.score}/100
                          </td>
                          <td className="px-5 py-4">
                            <span
                              className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${
                                PRIORITY_BADGE[lead.priority] || PRIORITY_BADGE.medium
                              }`}
                            >
                              {lead.priority}
                            </span>
                          </td>
                          <td className="px-5 py-4">
                            <select
                              value={lead.status}
                              disabled={isPending}
                              onChange={(e) =>
                                handleLeadStatus(lead.id, e.target.value as LeadStatus)
                              }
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
                          <td className="px-5 py-4 text-right whitespace-nowrap space-x-1.5">
                            <button
                              type="button"
                              onClick={() => setSelectedLead(lead)}
                              className="text-xs font-medium text-[#22D3EE] hover:underline px-2 py-1 cursor-pointer"
                            >
                              Manage
                            </button>
                            <button
                              type="button"
                              onClick={() => handleConvertLead(lead)}
                              title="Convert to Client"
                              className="p-1.5 rounded-lg text-[#34D399] hover:bg-emerald-500/10 cursor-pointer"
                            >
                              <UserPlus className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => handleDeleteLead(lead.id)}
                              title="Delete Lead"
                              className="p-1.5 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {filteredLeads.length === 0 && (
                        <tr>
                          <td colSpan={6} className="px-5 py-12 text-center text-xs text-[#64748B]">
                            No enquiries match your filters.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            </div>
          )}

          {/* TAB: CLIENTS */}
          {activeTab === 'clients' && (
            <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
              {clients.map((client) => (
                <div key={client.id} className="card-studio flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-3">
                      <div>
                        <h3 className="text-base font-bold text-white">{client.full_name}</h3>
                        {client.company_name && (
                          <p className="text-xs text-[#94A3B8]">{client.company_name}</p>
                        )}
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${
                          STATUS_BADGE[client.status] || STATUS_BADGE.active
                        }`}
                      >
                        {client.status}
                      </span>
                    </div>
                    <div className="space-y-1.5 text-xs text-[#CBD5E1]">
                      <a
                        href={`mailto:${client.email}`}
                        className="flex items-center gap-2 hover:text-[#22D3EE]"
                      >
                        <Mail className="w-3.5 h-3.5 text-[#64748B]" />
                        <span className="truncate">{client.email}</span>
                      </a>
                      {client.website_url && (
                        <a
                          href={client.website_url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-2 hover:text-[#22D3EE]"
                        >
                          <Globe className="w-3.5 h-3.5 text-[#64748B]" />
                          <span className="truncate">{client.website_url}</span>
                        </a>
                      )}
                    </div>
                    {client.notes && (
                      <p className="text-xs text-[#94A3B8] mt-3 pt-3 border-t border-white/[0.06] line-clamp-3">
                        {client.notes}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => {
                        setClientForm(client);
                        setClientModalOpen(true);
                      }}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteClient(client.id)}
                      className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {clients.length === 0 && (
                <div className="md:col-span-2 xl:col-span-3 card-studio text-center py-12">
                  <Users className="w-8 h-8 text-[#64748B] mx-auto mb-3" />
                  <p className="text-sm font-semibold text-white">No clients yet</p>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Add a client manually or convert any enquiry from Enquiries &amp; Leads.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB: PROJECTS */}
          {activeTab === 'projects' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {crmProjects.map((project) => (
                <div key={project.id} className="card-studio flex flex-col justify-between gap-4">
                  <div>
                    <div className="flex items-start justify-between gap-3 mb-2">
                      <div>
                        <span className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE]">
                          {project.category.replace('-', ' ')}
                        </span>
                        <h3 className="text-lg font-bold text-white mt-0.5">{project.title}</h3>
                        <p className="text-xs text-[#64748B]">{getClientName(project.client_id)}</p>
                      </div>
                      <span
                        className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border shrink-0 ${
                          STATUS_BADGE[project.status] || STATUS_BADGE.planned
                        }`}
                      >
                        {project.status.replace('_', ' ')}
                      </span>
                    </div>

                    {project.summary && (
                      <p className="text-xs text-[#94A3B8] leading-relaxed mt-3">
                        {project.summary}
                      </p>
                    )}

                    <div className="mt-4">
                      <div className="flex justify-between text-xs mb-1.5">
                        <span className="text-[#94A3B8]">Progress</span>
                        <span className="font-mono text-white">{project.progress}%</span>
                      </div>
                      <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#06B6D4] to-[#10B981]"
                          style={{ width: `${project.progress}%` }}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap gap-4 mt-4 text-xs text-[#94A3B8]">
                      {project.budget && <span>Budget: <strong className="text-white">{project.budget}</strong></span>}
                      {project.deadline && <span>Deadline: <strong className="text-white">{project.deadline}</strong></span>}
                    </div>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => {
                        setCrmProjectForm(project);
                        setCrmProjectModalOpen(true);
                      }}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeleteCrmProject(project.id)}
                      className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
              {crmProjects.length === 0 && (
                <div className="md:col-span-2 card-studio text-center py-12">
                  <Briefcase className="w-8 h-8 text-[#64748B] mx-auto mb-3" />
                  <p className="text-sm font-semibold text-white">No client projects yet</p>
                  <p className="text-xs text-[#94A3B8] mt-1">
                    Click &ldquo;Add Project&rdquo; to track milestones, budgets, and deadlines.
                  </p>
                </div>
              )}
            </div>
          )}

          {/* TAB: PORTFOLIO */}
          {activeTab === 'portfolio' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {portfolio.map((item) => (
                <div key={item.id} className="card-studio flex flex-col justify-between gap-4">
                  <div>
                    <span className="text-[10px] font-mono uppercase tracking-wider text-[#22D3EE]">
                      {item.category}
                    </span>
                    <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
                    <p className="text-xs text-[#94A3B8] mt-2 leading-relaxed">{item.summary}</p>
                  </div>
                  <div className="flex items-center justify-end gap-2 pt-3 border-t border-white/[0.06]">
                    <button
                      type="button"
                      onClick={() => openPortfolioModal(item)}
                      className="btn-secondary text-xs py-1.5 px-3"
                    >
                      <Edit3 className="w-3.5 h-3.5" />
                      <span>Edit</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => handleDeletePortfolio(item.id)}
                      className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}

          {/* TAB: SECURITY & ACCESS */}
          {activeTab === 'security' && (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl">
              <div className="card-studio space-y-4">
                <div className="flex items-center gap-2.5 text-[#34D399]">
                  <ShieldCheck className="w-5 h-5" />
                  <h2 className="text-base font-bold text-white">Active Admin Session</h2>
                </div>
                <div className="space-y-2 text-sm">
                  <p className="text-[#94A3B8]">
                    Signed in as: <strong className="text-white">{adminEmail}</strong>
                  </p>
                  <p className="text-[#94A3B8]">
                    Assigned role:{' '}
                    <span className="font-mono text-xs uppercase px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30">
                      {adminRole}
                    </span>
                  </p>
                  <p className="text-xs text-[#64748B] pt-2">
                    Authentication method: Email &amp; Password only (OAuth &amp; public sign-up disabled).
                  </p>
                </div>
                <div className="pt-3 flex flex-wrap gap-3">
                  <Link href="/auth/update-password" className="btn-primary text-xs py-2.5 px-4">
                    <KeyRound className="w-3.5 h-3.5" />
                    <span>Change Password</span>
                  </Link>
                  <Link href="/auth/reset-password" className="btn-secondary text-xs py-2.5 px-4">
                    <span>Forgot Password Flow</span>
                  </Link>
                </div>
              </div>

              <div className="card-studio space-y-3">
                <h2 className="text-base font-bold text-white mb-2">Security Checklist</h2>
                {[
                  'Strict Email + Password authentication only',
                  'Forgot Password → New Password recovery enabled',
                  'Middleware protects all /admin/:path* routes',
                  'Role-based RLS migration ready (supabase/migrations/)',
                  'Contact & project forms save directly to Supabase',
                ].map((item) => (
                  <div key={item} className="flex items-start gap-2.5 text-xs text-[#CBD5E1]">
                    <CheckCircle2 className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
                    <span>{item}</span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </main>
      </div>

      {/* MODAL: LEAD DETAIL */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedLead(null);
          }}
        >
          <div className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div className="min-w-0">
                <h2 className="text-xl font-bold text-white truncate">{selectedLead.full_name}</h2>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1.5 text-xs text-[#94A3B8]">
                  <a
                    href={`mailto:${selectedLead.email}`}
                    className="inline-flex items-center gap-1.5 hover:text-[#22D3EE]"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>{selectedLead.email}</span>
                  </a>
                  {selectedLead.phone && (
                    <a
                      href={`tel:${selectedLead.phone}`}
                      className="inline-flex items-center gap-1.5 hover:text-[#22D3EE]"
                    >
                      <Phone className="w-3.5 h-3.5" />
                      <span>{selectedLead.phone}</span>
                    </a>
                  )}
                  {selectedLead.website_url && (
                    <a
                      href={selectedLead.website_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 hover:text-[#22D3EE]"
                    >
                      <Globe className="w-3.5 h-3.5" />
                      <span className="truncate max-w-[180px]">{selectedLead.website_url}</span>
                    </a>
                  )}
                </div>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLead(null)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer shrink-0"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[11px] font-mono uppercase px-2.5 py-1 rounded-full border ${STATUS_BADGE[selectedLead.status] || STATUS_BADGE.new}`}>
                {selectedLead.status.replace('_', ' ')}
              </span>
              <span className={`text-[11px] font-mono uppercase px-2.5 py-1 rounded-full border ${PRIORITY_BADGE[selectedLead.priority] || PRIORITY_BADGE.medium}`}>
                {selectedLead.priority} priority &bull; {selectedLead.score}/100
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#94A3B8] px-2.5 py-1 rounded-full bg-white/[0.04] border border-white/[0.08]">
                <Calendar className="w-3 h-3" />
                {formatDateTime(selectedLead.created_at)}
              </span>
              <button
                type="button"
                onClick={() => handleConvertLead(selectedLead)}
                className="sm:ml-auto inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-pointer hover:bg-emerald-500/25"
              >
                <UserPlus className="w-3.5 h-3.5" />
                <span>Convert to Client</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3">
                <span className="text-[10px] font-mono uppercase text-[#64748B] block mb-0.5">Company</span>
                <span className="text-white font-medium">{selectedLead.company_name || '—'}</span>
              </div>
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3">
                <span className="text-[10px] font-mono uppercase text-[#64748B] block mb-0.5">Budget</span>
                <span className="text-white font-medium">{selectedLead.budget_range || 'Custom'}</span>
              </div>
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3">
                <span className="text-[10px] font-mono uppercase text-[#64748B] block mb-0.5">Timeline</span>
                <span className="text-white font-medium">{selectedLead.timeline || 'Flexible'}</span>
              </div>
            </div>

            <div className="bg-[#070B14] border border-white/[0.07] rounded-xl p-4 text-sm text-[#CBD5E1] leading-relaxed">
              <p className="text-[10px] font-mono uppercase tracking-wider text-[#64748B] mb-1.5">
                Project Brief
              </p>
              {selectedLead.project_description}
            </div>

            {selectedLead.ai_summary && (
              <div className="bg-[#06B6D4]/8 border border-[#06B6D4]/25 rounded-xl p-4 text-xs text-[#E2E8F0]">
                <p className="flex items-center gap-1.5 font-mono uppercase tracking-wider text-[#22D3EE] mb-1.5 text-[10px]">
                  <Sparkles className="w-3.5 h-3.5" />
                  Summary Brief
                </p>
                {selectedLead.ai_summary}
              </div>
            )}

            {/* Notes */}
            <div className="space-y-3">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8] flex items-center gap-1.5">
                <MessageSquare className="w-3.5 h-3.5" />
                Internal Notes
              </h3>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  type="text"
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Add an internal note..."
                  className="form-input-custom py-2 text-xs flex-1"
                />
                <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-4">
                  Save
                </button>
              </form>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {notes
                  .filter((n) => n.lead_id === selectedLead.id)
                  .map((note) => (
                    <div
                      key={note.id}
                      className="bg-[#070B14] border border-white/[0.06] rounded-lg px-3.5 py-2.5 text-xs"
                    >
                      <p className="text-[#E2E8F0]">{note.note}</p>
                      <div className="flex items-center justify-between gap-2 text-[10px] text-[#64748B] mt-1.5 font-mono">
                        <span>{note.created_by}</span>
                        <span>{formatDateTime(note.created_at)}</span>
                      </div>
                    </div>
                  ))}
              </div>
            </div>

            {/* Activity */}
            <div className="space-y-2 pt-3 border-t border-white/[0.07]">
              <h3 className="text-xs font-mono uppercase tracking-wider text-[#94A3B8]">
                Activity Log
              </h3>
              <div className="space-y-2 max-h-40 overflow-y-auto text-xs text-[#94A3B8]">
                {activities
                  .filter((a) => a.lead_id === selectedLead.id)
                  .map((act) => (
                    <div key={act.id} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 pb-1.5 border-b border-white/[0.04]">
                      <span>{act.description}</span>
                      <span className="text-[10px] font-mono text-[#64748B] shrink-0">
                        {formatDateTime(act.created_at)}
                      </span>
                    </div>
                  ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CLIENT */}
      {clientModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setClientModalOpen(false);
          }}
        >
          <form
            onSubmit={handleSaveClient}
            className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">
                {clientForm.id ? 'Edit Client' : 'Add Client'}
              </h2>
              <button
                type="button"
                onClick={() => setClientModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className={LABEL_CLS}>Full Name *</label>
                <input
                  required
                  placeholder="Client full name"
                  value={clientForm.full_name || ''}
                  onChange={(e) => setClientForm({ ...clientForm, full_name: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Email Address *</label>
                <input
                  required
                  type="email"
                  placeholder="client@company.com"
                  value={clientForm.email || ''}
                  onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Company</label>
                <input
                  placeholder="Company name"
                  value={clientForm.company_name || ''}
                  onChange={(e) => setClientForm({ ...clientForm, company_name: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Phone</label>
                <input
                  placeholder="+91 ..."
                  value={clientForm.phone || ''}
                  onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Website URL</label>
                <input
                  placeholder="https://..."
                  value={clientForm.website_url || ''}
                  onChange={(e) => setClientForm({ ...clientForm, website_url: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Status</label>
                <select
                  value={clientForm.status || 'active'}
                  onChange={(e) =>
                    setClientForm({ ...clientForm, status: e.target.value as ClientStatus })
                  }
                  className="form-input-custom text-sm py-2"
                >
                  <option value="active">Active</option>
                  <option value="paused">Paused</option>
                  <option value="completed">Completed</option>
                  <option value="archived">Archived</option>
                </select>
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Notes</label>
              <textarea
                rows={3}
                placeholder="Account notes, preferences, or contract summary..."
                value={clientForm.notes || ''}
                onChange={(e) => setClientForm({ ...clientForm, notes: e.target.value })}
                className="form-input-custom text-sm py-2"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setClientModalOpen(false)}
                className="btn-secondary text-xs py-2 px-4"
              >
                Cancel
              </button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">
                {isPending ? 'Saving...' : 'Save Client'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: CRM PROJECT */}
      {crmProjectModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCrmProjectModalOpen(false);
          }}
        >
          <form
            onSubmit={handleSaveCrmProject}
            className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">
                {crmProjectForm.id ? 'Edit Project' : 'Add Project'}
              </h2>
              <button
                type="button"
                onClick={() => setCrmProjectModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div>
              <label className={LABEL_CLS}>Project Title *</label>
              <input
                required
                placeholder="e.g. Acme B2B Website Redesign"
                value={crmProjectForm.title || ''}
                onChange={(e) => setCrmProjectForm({ ...crmProjectForm, title: e.target.value })}
                className="form-input-custom text-sm py-2"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className={LABEL_CLS}>Linked Client</label>
                <select
                  value={crmProjectForm.client_id || ''}
                  onChange={(e) =>
                    setCrmProjectForm({ ...crmProjectForm, client_id: e.target.value || null })
                  }
                  className="form-input-custom text-sm py-2"
                >
                  <option value="">No Client Linked</option>
                  {clients.map((c) => (
                    <option key={c.id} value={c.id}>
                      {c.full_name}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Category</label>
                <select
                  value={crmProjectForm.category || 'web-development'}
                  onChange={(e) =>
                    setCrmProjectForm({
                      ...crmProjectForm,
                      category: e.target.value as ClientProjectCategory,
                    })
                  }
                  className="form-input-custom text-sm py-2"
                >
                  <option value="web-development">Web Development</option>
                  <option value="lead-generation">Lead Generation</option>
                  <option value="data-research">Data Research</option>
                  <option value="maintenance">Maintenance</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Status</label>
                <select
                  value={crmProjectForm.status || 'planned'}
                  onChange={(e) =>
                    setCrmProjectForm({
                      ...crmProjectForm,
                      status: e.target.value as ClientProjectStatus,
                    })
                  }
                  className="form-input-custom text-sm py-2"
                >
                  <option value="planned">Planned</option>
                  <option value="in_progress">In Progress</option>
                  <option value="review">In Review</option>
                  <option value="completed">Completed</option>
                  <option value="on_hold">On Hold</option>
                </select>
              </div>
              <div>
                <label className={LABEL_CLS}>Budget</label>
                <input
                  placeholder="e.g. ₹45,000 / $1,200"
                  value={crmProjectForm.budget || ''}
                  onChange={(e) => setCrmProjectForm({ ...crmProjectForm, budget: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Deadline</label>
                <input
                  type="date"
                  value={crmProjectForm.deadline || ''}
                  onChange={(e) => setCrmProjectForm({ ...crmProjectForm, deadline: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Progress (%)</label>
                <input
                  type="number"
                  min={0}
                  max={100}
                  value={crmProjectForm.progress ?? 0}
                  onChange={(e) =>
                    setCrmProjectForm({ ...crmProjectForm, progress: Number(e.target.value) })
                  }
                  className="form-input-custom text-sm py-2"
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Summary &amp; Scope</label>
              <textarea
                rows={3}
                placeholder="Deliverables, milestones, and technical scope..."
                value={crmProjectForm.summary || ''}
                onChange={(e) => setCrmProjectForm({ ...crmProjectForm, summary: e.target.value })}
                className="form-input-custom text-sm py-2"
              />
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCrmProjectModalOpen(false)}
                className="btn-secondary text-xs py-2 px-4"
              >
                Cancel
              </button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">
                {isPending ? 'Saving...' : 'Save Project'}
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: PORTFOLIO */}
      {portfolioModalOpen && (
        <div
          className="fixed inset-0 z-[70] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setPortfolioModalOpen(false);
          }}
        >
          <form
            onSubmit={handleSavePortfolio}
            className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-4 shadow-2xl"
          >
            <div className="flex items-center justify-between pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">
                {portfolioForm.id ? 'Edit Showcase' : 'Add Showcase'}
              </h2>
              <button
                type="button"
                onClick={() => setPortfolioModalOpen(false)}
                aria-label="Close modal"
                className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white hover:bg-white/[0.06] cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className={LABEL_CLS}>Title *</label>
                <input
                  required
                  placeholder="Project title"
                  value={portfolioForm.title || ''}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Category</label>
                <input
                  placeholder="Web Engineering"
                  value={portfolioForm.category || ''}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, category: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Summary</label>
              <textarea
                rows={2}
                placeholder="Short overview shown on /work..."
                value={portfolioForm.summary || ''}
                onChange={(e) => setPortfolioForm({ ...portfolioForm, summary: e.target.value })}
                className="form-input-custom text-sm py-2"
              />
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              <div>
                <label className={LABEL_CLS}>Challenge</label>
                <textarea
                  rows={2}
                  value={portfolioForm.challenge || ''}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, challenge: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
              <div>
                <label className={LABEL_CLS}>Solution</label>
                <textarea
                  rows={2}
                  value={portfolioForm.solution || ''}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, solution: e.target.value })}
                  className="form-input-custom text-sm py-2"
                />
              </div>
            </div>
            <div>
              <label className={LABEL_CLS}>Deliverables (one per line)</label>
              <textarea
                rows={3}
                value={deliverablesInput}
                onChange={(e) => setDeliverablesInput(e.target.value)}
                className="form-input-custom text-sm py-2 font-mono"
                placeholder="Custom Next.js architecture&#10;Lead capture integration"
              />
            </div>
            <div>
              <label className={LABEL_CLS}>Technologies (comma separated)</label>
              <input
                value={techInput}
                onChange={(e) => setTechInput(e.target.value)}
                className="form-input-custom text-sm py-2 font-mono"
                placeholder="Next.js, TypeScript, Tailwind CSS"
              />
            </div>
            <div className="flex flex-wrap items-center gap-6 pt-1 text-xs text-[#CBD5E1]">
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={portfolioForm.published ?? true}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, published: e.target.checked })}
                  className="accent-[#06B6D4]"
                />
                <span>Published on /work</span>
              </label>
              <label className="inline-flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={Boolean(portfolioForm.featured)}
                  onChange={(e) => setPortfolioForm({ ...portfolioForm, featured: e.target.checked })}
                  className="accent-[#10B981]"
                />
                <span>Featured</span>
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setPortfolioModalOpen(false)}
                className="btn-secondary text-xs py-2 px-4"
              >
                Cancel
              </button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">
                {isPending ? 'Saving...' : 'Save Showcase'}
              </button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
