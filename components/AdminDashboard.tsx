'use client';

import React, { useState, useEffect, useTransition } from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import {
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
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit3,
  X,
  Search,
  Menu,
  PanelLeftClose,
  PanelLeftOpen,
  Sun,
  Moon,
  AlertTriangle,
  UserPlus,
  Mail,
  Phone,
  Globe,
  Calendar,
  Sparkles,
  FileText,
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
import {
  createLeadAdminAction,
  bulkUpdateLeadStatusAction,
  upsertTaskAction,
  deleteTaskAction,
  upsertInvoiceAction,
  deleteInvoiceAction,
  upsertExpenseAction,
  deleteExpenseAction,
  markNotificationReadAction,
  markAllNotificationsReadAction,
  logCommunicationAction,
  upsertEmailTemplateAction,
  deleteEmailTemplateAction,
  updateTeamMemberAction,
  updateAgencySettingsAction,
} from '@/actions/command-center';
import { upsertPortfolioProject, deletePortfolioProject } from '@/actions/portfolio';
import type { AdminBlogPost } from '@/actions/blog';
import BlogModule from '@/components/admin/BlogModule';
import type { LeadStatus } from '@/lib/supabase/types';
import type { VerifiedProject } from '@/lib/config/site';
import CommandPalette from './admin/CommandPalette';
import OverviewModule from './admin/OverviewModule';
import LeadsModule from './admin/LeadsModule';
import TasksModule from './admin/TasksModule';
import FinanceModule from './admin/FinanceModule';
import {
  AnalyticsModule,
  CommunicationsModule,
  TeamModule,
  NotificationsModule,
  SettingsModule,
} from './admin/OpsModules';
import {
  type ActivityItem,
  type AdminTab,
  type AgencySettingsItem,
  type CommunicationItem,
  type EmailTemplateItem,
  type ExpenseItem,
  type InvoiceItem,
  type InvoiceLineItem,
  type InvoiceStatus,
  type LeadItem,
  type NoteItem,
  type NotificationItem,
  type SystemHealth,
  type TaskItem,
  type TaskPriority,
  type TaskStatus,
  type TeamMemberItem,
  PRIORITY_BADGE,
  STATUS_BADGE,
  formatDateTime,
} from './admin/types';

interface AdminDashboardProps {
  initialLeads: LeadItem[];
  initialProjects: VerifiedProject[];
  initialClients?: CrmClient[];
  initialCrmProjects?: CrmProject[];
  initialTasks?: TaskItem[];
  initialInvoices?: InvoiceItem[];
  initialExpenses?: ExpenseItem[];
  initialNotifications?: NotificationItem[];
  initialCommunications?: CommunicationItem[];
  initialTemplates?: EmailTemplateItem[];
  initialTeam?: TeamMemberItem[];
  initialSettings: AgencySettingsItem;
  systemHealth: SystemHealth;
  adminEmail: string;
  adminRole?: string;
  isDemoMode: boolean;
  serviceRoleMissing?: boolean;
  migrationNeeded?: boolean;
  initialActivities?: ActivityItem[];
  initialNotes?: NoteItem[];
  initialBlogPosts?: AdminBlogPost[];
}

const LABEL_CLS =
  'block text-[10px] font-mono font-semibold uppercase tracking-wider text-[#94A3B8] mb-1.5';

const NAV_GROUPS: {
  label: string;
  items: { key: AdminTab; label: string; icon: React.ComponentType<{ className?: string }> }[];
}[] = [
  {
    label: 'Workspace',
    items: [
      { key: 'overview', label: 'Overview', icon: LayoutDashboard },
      { key: 'leads', label: 'CRM Leads', icon: Inbox },
      { key: 'clients', label: 'Clients', icon: Users },
      { key: 'projects', label: 'Projects', icon: Briefcase },
      { key: 'tasks', label: 'Tasks', icon: CheckSquare },
    ],
  },
  {
    label: 'Business',
    items: [
      { key: 'finance', label: 'Finance', icon: Receipt },
      { key: 'analytics', label: 'Analytics', icon: BarChart3 },
      { key: 'communications', label: 'Communications', icon: MessageSquare },
      { key: 'portfolio', label: 'Portfolio', icon: Layers },
      { key: 'blog', label: 'Blog', icon: FileText },
    ],
  },
  {
    label: 'System',
    items: [
      { key: 'team', label: 'Team & Access', icon: Shield },
      { key: 'notifications', label: 'Notifications', icon: Bell },
      { key: 'settings', label: 'Settings', icon: Settings },
    ],
  },
];

export default function AdminDashboard({
  initialLeads,
  initialProjects,
  initialBlogPosts = [],
  initialClients = [],
  initialCrmProjects = [],
  initialTasks = [],
  initialInvoices = [],
  initialExpenses = [],
  initialNotifications = [],
  initialCommunications = [],
  initialTemplates = [],
  initialTeam = [],
  initialSettings,
  systemHealth,
  adminEmail,
  adminRole = 'owner',
  isDemoMode,
  serviceRoleMissing = false,
  migrationNeeded = false,
  initialActivities = [],
  initialNotes = [],
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [collapsed, setCollapsed] = useState(false);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);
  const [lightMode, setLightMode] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toast, setToast] = useState<{ type: 'ok' | 'err'; text: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  // Entity state
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [activities, setActivities] = useState<ActivityItem[]>(initialActivities);
  const [notes, setNotes] = useState<NoteItem[]>(initialNotes);
  const [clients, setClients] = useState<CrmClient[]>(initialClients);
  const [crmProjects, setCrmProjects] = useState<CrmProject[]>(initialCrmProjects);
  const [tasks, setTasks] = useState<TaskItem[]>(initialTasks);
  const [invoices, setInvoices] = useState<InvoiceItem[]>(initialInvoices);
  const [expenses, setExpenses] = useState<ExpenseItem[]>(initialExpenses);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [communications, setCommunications] = useState<CommunicationItem[]>(initialCommunications);
  const [templates, setTemplates] = useState<EmailTemplateItem[]>(initialTemplates);
  const [team, setTeam] = useState<TeamMemberItem[]>(initialTeam);
  const [settings, setSettings] = useState<AgencySettingsItem>(initialSettings);
  const [portfolio, setPortfolio] = useState<VerifiedProject[]>(initialProjects);

  // Modals state
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [newNoteText, setNewNoteText] = useState('');
  const [createLeadOpen, setCreateLeadOpen] = useState(false);
  const [newLeadForm, setNewLeadForm] = useState({
    full_name: '',
    email: '',
    phone: '',
    company_name: '',
    service: 'Web Development',
    budget_range: 'Custom Scope',
    timeline: '1 - 2 Months',
    project_description: '',
  });

  const [clientModalOpen, setClientModalOpen] = useState(false);
  const [clientForm, setClientForm] = useState<Partial<CrmClient>>({});

  const [projectModalOpen, setProjectModalOpen] = useState(false);
  const [projectForm, setProjectForm] = useState<Partial<CrmProject>>({});

  const [taskModalOpen, setTaskModalOpen] = useState(false);
  const [taskForm, setTaskForm] = useState<Partial<TaskItem>>({});

  const [invoiceModalOpen, setInvoiceModalOpen] = useState(false);
  const [invoiceForm, setInvoiceForm] = useState<Partial<InvoiceItem>>({});
  const [lineItems, setLineItems] = useState<InvoiceLineItem[]>([
    { description: '', qty: 1, rate: 0 },
  ]);

  const [expenseModalOpen, setExpenseModalOpen] = useState(false);
  const [expenseForm, setExpenseForm] = useState<Partial<ExpenseItem>>({});

  const [portfolioModalOpen, setPortfolioModalOpen] = useState(false);
  const [portfolioForm, setPortfolioForm] = useState<Partial<VerifiedProject>>({});
  const [deliverablesInput, setDeliverablesInput] = useState('');
  const [techInput, setTechInput] = useState('');

  const notify = (type: 'ok' | 'err', text: string) => {
    setToast({ type, text });
    setTimeout(() => setToast(null), 3500);
  };

  const unreadCount = notifications.filter((n) => !n.is_read).length;
  const activeNavLabel =
    NAV_GROUPS.flatMap((g) => g.items).find((i) => i.key === activeTab)?.label || 'Overview';

  // Keyboard shortcuts: Ctrl+K Command Palette & Escape close
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setPaletteOpen((p) => !p);
      } else if (e.key === 'Escape') {
        setPaletteOpen(false);
        setMobileNavOpen(false);
        setSelectedLead(null);
        setCreateLeadOpen(false);
        setClientModalOpen(false);
        setProjectModalOpen(false);
        setTaskModalOpen(false);
        setInvoiceModalOpen(false);
        setExpenseModalOpen(false);
        setPortfolioModalOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const anyModalOpen = Boolean(
    paletteOpen ||
      mobileNavOpen ||
      selectedLead ||
      createLeadOpen ||
      clientModalOpen ||
      projectModalOpen ||
      taskModalOpen ||
      invoiceModalOpen ||
      expenseModalOpen ||
      portfolioModalOpen
  );

  useEffect(() => {
    if (!anyModalOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [anyModalOpen]);

  const handleQuickAction = (action: 'lead' | 'client' | 'project' | 'task' | 'invoice') => {
    if (action === 'lead') {
      setCreateLeadOpen(true);
    } else if (action === 'client') {
      setClientForm({ status: 'active' });
      setClientModalOpen(true);
    } else if (action === 'project') {
      setProjectForm({ category: 'web-development', status: 'planned', progress: 0 });
      setProjectModalOpen(true);
    } else if (action === 'task') {
      setTaskForm({ priority: 'medium', status: 'todo' });
      setTaskModalOpen(true);
    } else if (action === 'invoice') {
      const nextNum = `${settings.invoice_prefix}-${String(invoices.length + 1).padStart(4, '0')}`;
      setInvoiceForm({
        invoice_number: nextNum,
        currency: settings.currency,
        tax_rate: settings.tax_rate,
        status: 'draft',
        issue_date: new Date().toISOString().slice(0, 10),
      });
      setLineItems([{ description: '', qty: 1, rate: 0 }]);
      setInvoiceModalOpen(true);
    }
  };

  const handleSignOut = async () => {
    const supabase = createClientBrowser();
    if (supabase) await supabase.auth.signOut();
    router.push('/admin/login');
    router.refresh();
  };

  // Handlers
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
        notify('ok', `Status updated to ${newStatus.replace('_', ' ')}`);
      } else notify('err', res.message || 'Failed to update status.');
    });
  };

  const handleBulkStatus = (ids: string[], status: LeadStatus) => {
    startTransition(async () => {
      const res = await bulkUpdateLeadStatusAction(ids, status);
      if (res.success) {
        setLeads((prev) => prev.map((l) => (ids.includes(l.id) ? { ...l, status } : l)));
        notify('ok', res.message);
      } else notify('err', res.message);
    });
  };

  const handleCreateLead = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await createLeadAdminAction({
        full_name: newLeadForm.full_name,
        email: newLeadForm.email,
        phone: newLeadForm.phone || null,
        company_name: newLeadForm.company_name || null,
        service_interests: [newLeadForm.service],
        budget_range: newLeadForm.budget_range,
        timeline: newLeadForm.timeline,
        project_description: newLeadForm.project_description,
      });
      if (res.success && res.lead) {
        setLeads((prev) => [res.lead!, ...prev]);
        setCreateLeadOpen(false);
        setNewLeadForm({
          full_name: '',
          email: '',
          phone: '',
          company_name: '',
          service: 'Web Development',
          budget_range: 'Custom Scope',
          timeline: '1 - 2 Months',
          project_description: '',
        });
        notify('ok', res.message);
      } else notify('err', res.message);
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
          { id: `note-${Date.now()}`, lead_id: selectedLead.id, note: text, created_by: adminEmail, created_at: new Date().toISOString() },
          ...prev,
        ]);
        setNewNoteText('');
        notify('ok', 'Note saved.');
      } else notify('err', res.message || 'Failed.');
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
      } else notify('err', res.message);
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
      } else notify('err', res.message);
    });
  };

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
        setClients((prev) =>
          prev.some((c) => c.id === res.client!.id)
            ? prev.map((c) => (c.id === res.client!.id ? res.client! : c))
            : [res.client!, ...prev]
        );
        setClientModalOpen(false);
        setClientForm({});
        notify('ok', res.message);
      } else notify('err', res.message);
    });
  };

  const handleSaveProject = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await upsertClientProjectAction({
        id: projectForm.id,
        client_id: projectForm.client_id || null,
        title: projectForm.title || '',
        category: (projectForm.category || 'web-development') as ClientProjectCategory,
        status: (projectForm.status || 'planned') as ClientProjectStatus,
        budget: projectForm.budget || null,
        deadline: projectForm.deadline || null,
        progress: Number(projectForm.progress ?? 0),
        summary: projectForm.summary || null,
      });
      if (res.success && res.project) {
        setCrmProjects((prev) =>
          prev.some((p) => p.id === res.project!.id)
            ? prev.map((p) => (p.id === res.project!.id ? res.project! : p))
            : [res.project!, ...prev]
        );
        setProjectModalOpen(false);
        setProjectForm({});
        notify('ok', res.message);
      } else notify('err', res.message);
    });
  };

  const handleSaveTask = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await upsertTaskAction(taskForm);
      if (res.success && res.task) {
        setTasks((prev) =>
          prev.some((t) => t.id === res.task!.id)
            ? prev.map((t) => (t.id === res.task!.id ? res.task! : t))
            : [res.task!, ...prev]
        );
        setTaskModalOpen(false);
        setTaskForm({});
        notify('ok', res.message);
      } else notify('err', res.message);
    });
  };

  const handleToggleTaskDone = (task: TaskItem) => {
    const next: TaskStatus = task.status === 'done' ? 'todo' : 'done';
    startTransition(async () => {
      const res = await upsertTaskAction({ ...task, status: next });
      if (res.success && res.task) {
        setTasks((prev) => prev.map((t) => (t.id === task.id ? res.task! : t)));
      }
    });
  };

  const handleSaveInvoice = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const cleanItems = lineItems.filter((li) => li.description.trim() !== '');
      const res = await upsertInvoiceAction({
        id: invoiceForm.id,
        invoice_number: invoiceForm.invoice_number || `${settings.invoice_prefix}-${Date.now()}`,
        client_id: invoiceForm.client_id || null,
        project_id: invoiceForm.project_id || null,
        title: invoiceForm.title || 'Project Invoice',
        line_items: cleanItems.length ? cleanItems : [{ description: 'Services', qty: 1, rate: 0 }],
        tax_rate: Number(invoiceForm.tax_rate ?? settings.tax_rate),
        currency: invoiceForm.currency || settings.currency,
        status: (invoiceForm.status || 'draft') as InvoiceStatus,
        issue_date: invoiceForm.issue_date || new Date().toISOString().slice(0, 10),
        due_date: invoiceForm.due_date || null,
        notes: invoiceForm.notes || null,
      });
      if (res.success && res.invoice) {
        setInvoices((prev) =>
          prev.some((i) => i.id === res.invoice!.id)
            ? prev.map((i) => (i.id === res.invoice!.id ? res.invoice! : i))
            : [res.invoice!, ...prev]
        );
        setInvoiceModalOpen(false);
        setInvoiceForm({});
        notify('ok', res.message);
      } else notify('err', res.message);
    });
  };

  const handleSaveExpense = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const res = await upsertExpenseAction({
        title: expenseForm.title || '',
        category: expenseForm.category || 'software',
        amount: Number(expenseForm.amount ?? 0),
        currency: expenseForm.currency || settings.currency,
        expense_date: expenseForm.expense_date || new Date().toISOString().slice(0, 10),
        vendor: expenseForm.vendor || null,
        notes: expenseForm.notes || null,
      });
      if (res.success && res.expense) {
        setExpenses((prev) => [res.expense!, ...prev]);
        setExpenseModalOpen(false);
        setExpenseForm({});
        notify('ok', res.message);
      } else notify('err', res.message);
    });
  };

  const handleSavePortfolio = (e: React.FormEvent) => {
    e.preventDefault();
    startTransition(async () => {
      const payload: Partial<VerifiedProject> = {
        id: portfolioForm.id,
        slug:
          portfolioForm.slug ||
          (portfolioForm.title || 'project').toLowerCase().replace(/[^a-z0-9]+/g, '-'),
        title: portfolioForm.title || 'Untitled',
        category: portfolioForm.category || 'Web Engineering',
        projectType: portfolioForm.projectType || 'Reference Architecture',
        summary: portfolioForm.summary || '',
        challenge: portfolioForm.challenge || '',
        solution: portfolioForm.solution || '',
        deliverables: deliverablesInput.split('\n').map((s) => s.trim()).filter(Boolean),
        technologies: techInput.split(',').map((s) => s.trim()).filter(Boolean),
        featured: Boolean(portfolioForm.featured),
        published: portfolioForm.published ?? true,
        liveUrl: portfolioForm.liveUrl || undefined,
      };
      const res = await upsertPortfolioProject(payload);
      if (res.success) {
        const mapped: VerifiedProject = {
          id: payload.id || `proj-${Date.now()}`,
          slug: payload.slug!,
          title: payload.title!,
          category: payload.category!,
          projectType: payload.projectType!,
          summary: payload.summary!,
          challenge: payload.challenge!,
          solution: payload.solution!,
          deliverables: payload.deliverables!,
          technologies: payload.technologies!,
          featured: Boolean(payload.featured),
          published: Boolean(payload.published),
          liveUrl: payload.liveUrl,
        };
        setPortfolio((prev) =>
          prev.some((p) => p.id === mapped.id)
            ? prev.map((p) => (p.id === mapped.id ? mapped : p))
            : [mapped, ...prev]
        );
        setPortfolioModalOpen(false);
        setPortfolioForm({});
        notify('ok', 'Portfolio showcase saved.');
      } else notify('err', res.message || 'Unable to save showcase.');
    });
  };

  const renderSidebar = (isMobile = false) => (
    <div className="flex flex-col h-full">
      <div className="px-4 h-16 border-b border-white/[0.07] flex items-center justify-between gap-2 shrink-0">
        {(!collapsed || isMobile) && (
          <Link href="/" className="inline-flex flex-col leading-none">
            <span className="font-[family-name:var(--font-display)] font-extrabold text-xl tracking-[-0.04em] bg-gradient-to-b from-white to-[#CBD5E1] bg-clip-text text-transparent">
              Kelvyra<span className="text-[#22D3EE]">.</span>
            </span>
            <span className="font-mono text-[7.5px] tracking-[0.38em] uppercase text-[#64748B] mt-0.5">
              Command Center
            </span>
          </Link>
        )}
        {isMobile ? (
          <button
            type="button"
            onClick={() => setMobileNavOpen(false)}
            className="p-1.5 rounded-lg text-[#94A3B8] hover:text-white cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        ) : (
          <button
            type="button"
            onClick={() => setCollapsed((c) => !c)}
            aria-label="Toggle sidebar"
            className="p-1.5 rounded-lg text-[#64748B] hover:text-white hover:bg-white/[0.06] cursor-pointer mx-auto"
          >
            {collapsed ? <PanelLeftOpen className="w-4 h-4" /> : <PanelLeftClose className="w-4 h-4" />}
          </button>
        )}
      </div>

      <nav className="flex-1 px-2.5 py-4 space-y-5 overflow-y-auto">
        {NAV_GROUPS.map((group) => (
          <div key={group.label}>
            {(!collapsed || isMobile) && (
              <p className="px-3 mb-1.5 text-[9.5px] font-mono font-semibold uppercase tracking-[0.14em] text-[#475569]">
                {group.label}
              </p>
            )}
            <div className="space-y-0.5">
              {group.items.map((item) => {
                const Icon = item.icon;
                const active = activeTab === item.key;
                const showBadge = item.key === 'notifications' && unreadCount > 0;
                return (
                  <button
                    key={item.key}
                    type="button"
                    title={collapsed && !isMobile ? item.label : undefined}
                    onClick={() => {
                      setActiveTab(item.key);
                      setMobileNavOpen(false);
                    }}
                    className={`w-full flex items-center ${
                      collapsed && !isMobile ? 'justify-center px-2' : 'justify-between px-3'
                    } py-2 rounded-xl text-[13px] font-medium transition-all cursor-pointer ${
                      active
                        ? 'bg-[#06B6D4]/12 text-[#22D3EE] border border-[#06B6D4]/25'
                        : 'text-[#94A3B8] hover:text-white hover:bg-white/[0.04] border border-transparent'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <Icon className="w-4 h-4 shrink-0" />
                      {(!collapsed || isMobile) && <span>{item.label}</span>}
                    </span>
                    {(!collapsed || isMobile) && showBadge && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded-full bg-rose-500/20 text-rose-300 border border-rose-500/30">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                );
              })}
            </div>
          </div>
        ))}
      </nav>

      <div className="p-3 border-t border-white/[0.07] space-y-2.5">
        {(!collapsed || isMobile) && (
          <div className="rounded-xl bg-white/[0.03] border border-white/[0.06] px-3 py-2">
            <p className="text-xs font-semibold text-white truncate">{adminEmail}</p>
            <p className="text-[9.5px] font-mono uppercase tracking-wider text-[#34D399] mt-0.5">
              {adminRole}
            </p>
          </div>
        )}
        <div className={`flex ${collapsed && !isMobile ? 'flex-col' : ''} gap-1.5`}>
          <Link
            href="/"
            title="Open live website"
            className="flex-1 btn-secondary text-xs py-2 px-2 justify-center"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            {(!collapsed || isMobile) && <span>Site</span>}
          </Link>
          <button
            type="button"
            onClick={handleSignOut}
            title="Sign out"
            className="flex-1 inline-flex items-center justify-center gap-1.5 text-xs font-medium py-2 px-2 rounded-lg bg-rose-500/10 hover:bg-rose-500/20 text-rose-300 border border-rose-500/25 cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" />
            {(!collapsed || isMobile) && <span>Exit</span>}
          </button>
        </div>
      </div>
    </div>
  );

  return (
    <div
      className={`min-h-screen flex ${
        lightMode ? 'bg-[#F1F5F9] text-[#0F172A]' : 'bg-[#070B14] text-[#F8FAFC]'
      }`}
    >
      {/* Desktop Collapsible Sidebar */}
      <aside
        className={`hidden lg:block shrink-0 bg-[#05080F] border-r border-white/[0.07] sticky top-0 h-screen transition-all duration-200 ${
          collapsed ? 'w-[72px]' : 'w-60'
        }`}
      >
        {renderSidebar(false)}
      </aside>

      {/* Mobile Drawer */}
      {mobileNavOpen && (
        <div className="lg:hidden fixed inset-0 z-[70] flex">
          <div className="w-64 bg-[#05080F] border-r border-white/[0.08] h-full shadow-2xl">
            {renderSidebar(true)}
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
        <header
          className={`sticky top-0 z-30 h-16 px-4 sm:px-7 border-b backdrop-blur-xl flex items-center justify-between gap-4 ${
            lightMode
              ? 'bg-white/90 border-slate-200 text-slate-900'
              : 'bg-[#070B14]/90 border-white/[0.07] text-white'
          }`}
        >
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setMobileNavOpen(true)}
              aria-label="Open menu"
              className="lg:hidden p-2 rounded-lg bg-white/[0.05] border border-white/[0.09] text-[#CBD5E1] cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-2 text-xs sm:text-sm truncate">
              <span className="text-[#64748B] font-mono hidden sm:inline">Kelvyra</span>
              <span className="text-[#475569] hidden sm:inline">/</span>
              <span className="font-bold truncate">{activeNavLabel}</span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            {/* Global Search / Command Palette Trigger */}
            <button
              type="button"
              onClick={() => setPaletteOpen(true)}
              className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg bg-white/[0.05] hover:bg-white/[0.09] border border-white/[0.1] text-xs text-[#94A3B8] hover:text-white cursor-pointer"
            >
              <Search className="w-3.5 h-3.5 text-[#22D3EE]" />
              <span className="hidden md:inline">Search...</span>
              <kbd className="hidden md:inline font-mono text-[10px] px-1.5 py-0.5 rounded bg-black/30 text-[#94A3B8]">
                Ctrl K
              </kbd>
            </button>

            <button
              type="button"
              onClick={() => setActiveTab('notifications')}
              aria-label="Notifications"
              className="relative p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-[#94A3B8] hover:text-white cursor-pointer"
            >
              <Bell className="w-4 h-4" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-rose-500 text-[9px] font-bold text-white flex items-center justify-center">
                  {unreadCount}
                </span>
              )}
            </button>

            <button
              type="button"
              onClick={() => setLightMode((m) => !m)}
              aria-label="Toggle theme"
              className="p-2 rounded-lg bg-white/[0.04] hover:bg-white/[0.09] border border-white/[0.08] text-[#94A3B8] hover:text-white cursor-pointer"
            >
              {lightMode ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
            </button>
          </div>
        </header>

        {/* Body */}
        <main className="p-4 sm:p-7 flex-1 space-y-5">
          {/* Status Banners */}
          {serviceRoleMissing && (
            <div className="rounded-xl bg-amber-950/40 border border-amber-500/35 p-4 flex items-start gap-3 text-xs text-amber-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
              <div>
                <p className="font-semibold text-amber-100">SUPABASE_SERVICE_ROLE_KEY Missing</p>
                <p className="mt-0.5">
                  Add <code className="font-mono bg-black/30 px-1 rounded">SUPABASE_SERVICE_ROLE_KEY</code> to <code className="font-mono bg-black/30 px-1 rounded">.env.local</code> &amp; Vercel to enable live DB read/write across all CRM modules.
                </p>
              </div>
            </div>
          )}
          {migrationNeeded && !serviceRoleMissing && (
            <div className="rounded-xl bg-cyan-950/40 border border-cyan-500/30 p-4 flex items-start gap-3 text-xs text-cyan-200">
              <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5 text-cyan-300" />
              <div>
                <p className="font-semibold text-white">New Command Center Migration Pending</p>
                <p className="mt-0.5">
                  Run <code className="font-mono bg-black/30 px-1 rounded">supabase/migrations/20261224_command_center.sql</code> in Supabase SQL Editor to activate Tasks, Invoices, Expenses, Notifications, Communications &amp; Settings tables.
                </p>
              </div>
            </div>
          )}
          {isDemoMode && (
            <div className="rounded-xl bg-cyan-950/35 border border-cyan-500/30 p-3.5 text-xs text-cyan-200">
              Preview mode active — Supabase is not configured.
            </div>
          )}

          {/* Modules */}
          {activeTab === 'overview' && (
            <OverviewModule
              leads={leads}
              clients={clients}
              projects={crmProjects}
              tasks={tasks}
              invoices={invoices}
              expenses={expenses}
              activities={activities}
              currency={settings.currency}
              onNavigate={setActiveTab}
              onSelectLead={setSelectedLead}
              onQuickAction={handleQuickAction}
            />
          )}

          {activeTab === 'leads' && (
            <LeadsModule
              leads={leads}
              isPending={isPending}
              onSelectLead={setSelectedLead}
              onUpdateStatus={handleLeadStatus}
              onBulkUpdateStatus={handleBulkStatus}
              onConvertLead={handleConvertLead}
              onDeleteLead={handleDeleteLead}
              onOpenCreateLead={() => setCreateLeadOpen(true)}
            />
          )}

          {activeTab === 'clients' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button type="button" onClick={() => handleQuickAction('client')} className="btn-primary text-xs py-2 px-4">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Client</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-5">
                {clients.map((c) => (
                  <div key={c.id} className="card-studio flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-3">
                        <div>
                          <h3 className="text-base font-bold text-white">{c.full_name}</h3>
                          {c.company_name && <p className="text-xs text-[#94A3B8]">{c.company_name}</p>}
                        </div>
                        <span className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${STATUS_BADGE[c.status]}`}>
                          {c.status}
                        </span>
                      </div>
                      <a href={`mailto:${c.email}`} className="text-xs text-[#CBD5E1] hover:text-[#22D3EE] flex items-center gap-2">
                        <Mail className="w-3.5 h-3.5 text-[#64748B]" /> {c.email}
                      </a>
                      {c.notes && <p className="text-xs text-[#94A3B8] mt-3 line-clamp-3">{c.notes}</p>}
                    </div>
                    <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.06]">
                      <button type="button" onClick={() => { setClientForm(c); setClientModalOpen(true); }} className="btn-secondary text-xs py-1.5 px-3">
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!confirm('Delete client?')) return;
                          startTransition(async () => {
                            const res = await deleteClientAction(c.id);
                            if (res.success) {
                              setClients((p) => p.filter((x) => x.id !== c.id));
                              notify('ok', res.message);
                            } else notify('err', res.message);
                          });
                        }}
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {clients.length === 0 && (
                  <div className="md:col-span-2 xl:col-span-3 card-studio py-12 text-center text-xs text-[#64748B]">
                    No clients yet. Add one manually or convert a lead from CRM Leads.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'projects' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button type="button" onClick={() => handleQuickAction('project')} className="btn-primary text-xs py-2 px-4">
                  <Plus className="w-3.5 h-3.5" />
                  <span>Add Project</span>
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {crmProjects.map((p) => (
                  <div key={p.id} className="card-studio flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-2">
                        <div>
                          <span className="text-[10px] font-mono uppercase text-[#22D3EE]">{p.category.replace('-', ' ')}</span>
                          <h3 className="text-lg font-bold text-white">{p.title}</h3>
                        </div>
                        <span className={`text-[10px] font-mono uppercase px-2.5 py-0.5 rounded-full border ${STATUS_BADGE[p.status]}`}>
                          {p.status.replace('_', ' ')}
                        </span>
                      </div>
                      {p.summary && <p className="text-xs text-[#94A3B8] mt-2">{p.summary}</p>}
                      <div className="mt-4">
                        <div className="flex justify-between text-xs mb-1">
                          <span className="text-[#94A3B8]">Progress</span>
                          <span className="font-mono text-white">{p.progress}%</span>
                        </div>
                        <div className="h-2 rounded-full bg-white/[0.06] overflow-hidden">
                          <div className="h-full bg-gradient-to-r from-[#06B6D4] to-[#10B981]" style={{ width: `${p.progress}%` }} />
                        </div>
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.06]">
                      <button type="button" onClick={() => { setProjectForm(p); setProjectModalOpen(true); }} className="btn-secondary text-xs py-1.5 px-3">
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!confirm('Delete project?')) return;
                          startTransition(async () => {
                            const res = await deleteClientProjectAction(p.id);
                            if (res.success) {
                              setCrmProjects((prev) => prev.filter((x) => x.id !== p.id));
                              notify('ok', res.message);
                            } else notify('err', res.message);
                          });
                        }}
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
                {crmProjects.length === 0 && (
                  <div className="md:col-span-2 card-studio py-12 text-center text-xs text-[#64748B]">
                    No projects yet.
                  </div>
                )}
              </div>
            </div>
          )}

          {activeTab === 'tasks' && (
            <TasksModule
              tasks={tasks}
              leads={leads}
              clients={clients}
              projects={crmProjects}
              adminEmail={adminEmail}
              isPending={isPending}
              onSaveTask={() => {}}
              onToggleDone={handleToggleTaskDone}
              onDeleteTask={(id) => {
                if (!confirm('Delete task?')) return;
                startTransition(async () => {
                  const res = await deleteTaskAction(id);
                  if (res.success) {
                    setTasks((p) => p.filter((x) => x.id !== id));
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
              onOpenNewTask={() => handleQuickAction('task')}
              onEditTask={(t) => {
                setTaskForm(t);
                setTaskModalOpen(true);
              }}
            />
          )}

          {activeTab === 'finance' && (
            <FinanceModule
              invoices={invoices}
              expenses={expenses}
              clients={clients}
              settings={settings}
              onOpenNewInvoice={() => handleQuickAction('invoice')}
              onEditInvoice={(inv) => {
                setInvoiceForm(inv);
                setLineItems(inv.line_items?.length ? inv.line_items : [{ description: '', qty: 1, rate: 0 }]);
                setInvoiceModalOpen(true);
              }}
              onDeleteInvoice={(id) => {
                if (!confirm('Delete invoice?')) return;
                startTransition(async () => {
                  const res = await deleteInvoiceAction(id);
                  if (res.success) {
                    setInvoices((p) => p.filter((x) => x.id !== id));
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
              onOpenNewExpense={() => {
                setExpenseForm({ category: 'software', currency: settings.currency, expense_date: new Date().toISOString().slice(0, 10) });
                setExpenseModalOpen(true);
              }}
              onDeleteExpense={(id) => {
                if (!confirm('Delete expense?')) return;
                startTransition(async () => {
                  const res = await deleteExpenseAction(id);
                  if (res.success) {
                    setExpenses((p) => p.filter((x) => x.id !== id));
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
            />
          )}

          {activeTab === 'analytics' && (
            <AnalyticsModule
              leads={leads}
              clients={clients}
              projects={crmProjects}
              invoices={invoices}
              expenses={expenses}
              currency={settings.currency}
            />
          )}

          {activeTab === 'communications' && (
            <CommunicationsModule
              items={communications}
              templates={templates}
              leads={leads}
              clients={clients}
              isPending={isPending}
              onLog={(payload) => {
                startTransition(async () => {
                  const res = await logCommunicationAction(payload);
                  if (res.success && res.item) {
                    setCommunications((p) => [res.item!, ...p]);
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
              onSaveTemplate={(tpl) => {
                startTransition(async () => {
                  const res = await upsertEmailTemplateAction(tpl);
                  if (res.success && res.template) {
                    setTemplates((p) => [res.template!, ...p]);
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
              onDeleteTemplate={(id) => {
                startTransition(async () => {
                  const res = await deleteEmailTemplateAction(id);
                  if (res.success) {
                    setTemplates((p) => p.filter((t) => t.id !== id));
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
            />
          )}

          {activeTab === 'portfolio' && (
            <div className="space-y-5">
              <div className="flex justify-end">
                <button
                  type="button"
                  onClick={() => {
                    setPortfolioForm({ published: true, featured: false });
                    setDeliverablesInput('');
                    setTechInput('');
                    setPortfolioModalOpen(true);
                  }}
                  className="btn-primary text-xs py-2 px-4"
                >
                  <Plus className="w-3.5 h-3.5" /> Add Showcase
                </button>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                {portfolio.map((item) => (
                  <div key={item.id} className="card-studio flex flex-col justify-between gap-4">
                    <div>
                      <span className="text-[10px] font-mono uppercase text-[#22D3EE]">{item.category}</span>
                      <h3 className="text-lg font-bold text-white mt-1">{item.title}</h3>
                      <p className="text-xs text-[#94A3B8] mt-2">{item.summary}</p>
                    </div>
                    <div className="flex justify-end gap-2 pt-3 border-t border-white/[0.06]">
                      <button
                        type="button"
                        onClick={() => {
                          setPortfolioForm(item);
                          setDeliverablesInput((item.deliverables || []).join('\n'));
                          setTechInput((item.technologies || []).join(', '));
                          setPortfolioModalOpen(true);
                        }}
                        className="btn-secondary text-xs py-1.5 px-3"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          if (!confirm('Remove showcase?')) return;
                          startTransition(async () => {
                            const res = await deletePortfolioProject(item.id);
                            if (res.success) {
                              setPortfolio((p) => p.filter((x) => x.id !== item.id));
                              notify('ok', 'Showcase removed.');
                            } else notify('err', res.message || 'Error');
                          });
                        }}
                        className="p-2 rounded-lg text-rose-400 hover:bg-rose-500/10 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'blog' && (
            <BlogModule initialPosts={initialBlogPosts} notify={notify} />
          )}

          {activeTab === 'team' && (
            <TeamModule
              team={team}
              adminEmail={adminEmail}
              adminRole={adminRole}
              onUpdateMember={(id, role, is_active) => {
                startTransition(async () => {
                  const res = await updateTeamMemberAction(id, role, is_active);
                  if (res.success) {
                    setTeam((p) => p.map((m) => (m.id === id ? { ...m, role: role as TeamMemberItem['role'], is_active } : m)));
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
            />
          )}

          {activeTab === 'notifications' && (
            <NotificationsModule
              notifications={notifications}
              onMarkRead={(id) => {
                startTransition(async () => {
                  await markNotificationReadAction(id);
                  setNotifications((p) => p.map((n) => (n.id === id ? { ...n, is_read: true } : n)));
                });
              }}
              onMarkAllRead={() => {
                startTransition(async () => {
                  await markAllNotificationsReadAction();
                  setNotifications((p) => p.map((n) => ({ ...n, is_read: true })));
                });
              }}
            />
          )}

          {activeTab === 'settings' && (
            <SettingsModule
              settings={settings}
              health={systemHealth}
              isOwner={adminRole === 'owner'}
              isPending={isPending}
              onSave={(s) => {
                startTransition(async () => {
                  const res = await updateAgencySettingsAction(s);
                  if (res.success && res.settings) {
                    setSettings(res.settings);
                    notify('ok', res.message);
                  } else notify('err', res.message);
                });
              }}
            />
          )}
        </main>
      </div>

      {/* Toast */}
      {toast && (
        <div
          role="status"
          className={`fixed bottom-5 right-5 z-[95] px-4 py-3 rounded-xl text-xs font-medium border shadow-2xl flex items-center gap-3 max-w-sm ${
            toast.type === 'ok'
              ? 'bg-emerald-950/95 border-emerald-500/40 text-emerald-200'
              : 'bg-rose-950/95 border-rose-500/40 text-rose-200'
          }`}
        >
          <span>{toast.text}</span>
          <button type="button" onClick={() => setToast(null)} className="cursor-pointer opacity-70 hover:opacity-100">
            <X className="w-3.5 h-3.5" />
          </button>
        </div>
      )}

      {/* Command Palette */}
      <CommandPalette
        open={paletteOpen}
        onClose={() => setPaletteOpen(false)}
        onNavigate={setActiveTab}
        onQuickAction={handleQuickAction}
        onSelectLead={setSelectedLead}
        leads={leads}
        clients={clients}
        projects={crmProjects}
      />

      {/* MODAL: LEAD DETAIL */}
      {selectedLead && (
        <div
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelectedLead(null);
          }}
        >
          <div className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-5 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-white/[0.08] pb-4">
              <div>
                <h2 className="text-xl font-bold text-white">{selectedLead.full_name}</h2>
                <div className="flex flex-wrap gap-3 mt-1 text-xs text-[#94A3B8]">
                  <a href={`mailto:${selectedLead.email}`} className="inline-flex items-center gap-1 hover:text-[#22D3EE]">
                    <Mail className="w-3.5 h-3.5" /> {selectedLead.email}
                  </a>
                  {selectedLead.phone && (
                    <a href={`tel:${selectedLead.phone}`} className="inline-flex items-center gap-1 hover:text-[#22D3EE]">
                      <Phone className="w-3.5 h-3.5" /> {selectedLead.phone}
                    </a>
                  )}
                  {selectedLead.website_url && (
                    <a href={selectedLead.website_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 hover:text-[#22D3EE]">
                      <Globe className="w-3.5 h-3.5" /> Website
                    </a>
                  )}
                </div>
              </div>
              <button type="button" onClick={() => setSelectedLead(null)} className="text-[#94A3B8] hover:text-white cursor-pointer">
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className={`text-[11px] font-mono uppercase px-2.5 py-1 rounded-full border ${STATUS_BADGE[selectedLead.status] || STATUS_BADGE.new}`}>
                {selectedLead.status.replace('_', ' ')}
              </span>
              <span className={`text-[11px] font-mono uppercase px-2.5 py-1 rounded-full border ${PRIORITY_BADGE[selectedLead.priority] || PRIORITY_BADGE.medium}`}>
                {selectedLead.priority} &bull; {selectedLead.score}/100
              </span>
              <span className="inline-flex items-center gap-1 text-[11px] font-mono text-[#94A3B8] px-2.5 py-1 rounded-full bg-white/[0.04]">
                <Calendar className="w-3 h-3" /> {formatDateTime(selectedLead.created_at)}
              </span>
              <button
                type="button"
                onClick={() => handleConvertLead(selectedLead)}
                className="sm:ml-auto inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-full bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 cursor-pointer"
              >
                <UserPlus className="w-3.5 h-3.5" /> Convert to Client
              </button>
            </div>

            <div className="bg-[#070B14] border border-white/[0.07] rounded-xl p-4 text-sm text-[#CBD5E1] leading-relaxed">
              <p className="text-[10px] font-mono uppercase text-[#64748B] mb-1">Project Brief</p>
              {selectedLead.project_description}
            </div>

            {selectedLead.ai_summary && (
              <div className="bg-[#06B6D4]/8 border border-[#06B6D4]/25 rounded-xl p-4 text-xs text-[#E2E8F0]">
                <p className="flex items-center gap-1.5 font-mono uppercase text-[#22D3EE] mb-1 text-[10px]">
                  <Sparkles className="w-3.5 h-3.5" /> Executive Summary
                </p>
                {selectedLead.ai_summary}
              </div>
            )}

            <div className="space-y-2.5">
              <h3 className={LABEL_CLS}>Internal Notes</h3>
              <form onSubmit={handleAddNote} className="flex gap-2">
                <input
                  value={newNoteText}
                  onChange={(e) => setNewNoteText(e.target.value)}
                  placeholder="Add an internal note..."
                  className="form-input-custom py-2 text-xs flex-1"
                />
                <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-4">Save</button>
              </form>
              <div className="space-y-2 max-h-40 overflow-y-auto">
                {notes.filter((n) => n.lead_id === selectedLead.id).map((n) => (
                  <div key={n.id} className="bg-[#070B14] border border-white/[0.06] rounded-lg px-3.5 py-2.5 text-xs">
                    <p className="text-[#E2E8F0]">{n.note}</p>
                    <p className="text-[10px] font-mono text-[#64748B] mt-1">{n.created_by} &middot; {formatDateTime(n.created_at)}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-1.5 pt-3 border-t border-white/[0.07]">
              <h3 className={LABEL_CLS}>Activity Timeline</h3>
              <div className="max-h-36 overflow-y-auto space-y-1.5 text-xs text-[#94A3B8]">
                {activities.filter((a) => a.lead_id === selectedLead.id).map((a) => (
                  <div key={a.id} className="flex justify-between gap-3">
                    <span>{a.description}</span>
                    <span className="text-[10px] font-mono text-[#64748B] shrink-0">{formatDateTime(a.created_at)}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* MODAL: CREATE LEAD */}
      {createLeadOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setCreateLeadOpen(false); }}>
          <form onSubmit={handleCreateLead} className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">Add Lead</h2>
              <button type="button" onClick={() => setCreateLeadOpen(false)} className="text-[#94A3B8] hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className={LABEL_CLS}>Full Name *</label><input required value={newLeadForm.full_name} onChange={(e) => setNewLeadForm({ ...newLeadForm, full_name: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Email *</label><input required type="email" value={newLeadForm.email} onChange={(e) => setNewLeadForm({ ...newLeadForm, email: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Phone</label><input value={newLeadForm.phone} onChange={(e) => setNewLeadForm({ ...newLeadForm, phone: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Company</label><input value={newLeadForm.company_name} onChange={(e) => setNewLeadForm({ ...newLeadForm, company_name: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Service</label><select value={newLeadForm.service} onChange={(e) => setNewLeadForm({ ...newLeadForm, service: e.target.value })} className="form-input-custom text-sm py-2"><option>Web Development</option><option>B2B Lead Generation</option><option>Both</option></select></div>
              <div><label className={LABEL_CLS}>Budget</label><input value={newLeadForm.budget_range} onChange={(e) => setNewLeadForm({ ...newLeadForm, budget_range: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            </div>
            <div><label className={LABEL_CLS}>Requirements *</label><textarea required rows={3} value={newLeadForm.project_description} onChange={(e) => setNewLeadForm({ ...newLeadForm, project_description: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setCreateLeadOpen(false)} className="btn-secondary text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">Create Lead</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: CLIENT */}
      {clientModalOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setClientModalOpen(false); }}>
          <form onSubmit={handleSaveClient} className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">{clientForm.id ? 'Edit Client' : 'Add Client'}</h2>
              <button type="button" onClick={() => setClientModalOpen(false)} className="text-[#94A3B8] hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className={LABEL_CLS}>Full Name *</label><input required value={clientForm.full_name || ''} onChange={(e) => setClientForm({ ...clientForm, full_name: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Email *</label><input required type="email" value={clientForm.email || ''} onChange={(e) => setClientForm({ ...clientForm, email: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Company</label><input value={clientForm.company_name || ''} onChange={(e) => setClientForm({ ...clientForm, company_name: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Phone</label><input value={clientForm.phone || ''} onChange={(e) => setClientForm({ ...clientForm, phone: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Website</label><input value={clientForm.website_url || ''} onChange={(e) => setClientForm({ ...clientForm, website_url: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Status</label><select value={clientForm.status || 'active'} onChange={(e) => setClientForm({ ...clientForm, status: e.target.value as ClientStatus })} className="form-input-custom text-sm py-2"><option value="active">Active</option><option value="paused">Paused</option><option value="completed">Completed</option><option value="archived">Archived</option></select></div>
            </div>
            <div><label className={LABEL_CLS}>Notes</label><textarea rows={3} value={clientForm.notes || ''} onChange={(e) => setClientForm({ ...clientForm, notes: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setClientModalOpen(false)} className="btn-secondary text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">Save Client</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: PROJECT */}
      {projectModalOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setProjectModalOpen(false); }}>
          <form onSubmit={handleSaveProject} className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">{projectForm.id ? 'Edit Project' : 'Add Project'}</h2>
              <button type="button" onClick={() => setProjectModalOpen(false)} className="text-[#94A3B8] hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div><label className={LABEL_CLS}>Title *</label><input required value={projectForm.title || ''} onChange={(e) => setProjectForm({ ...projectForm, title: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className={LABEL_CLS}>Client</label><select value={projectForm.client_id || ''} onChange={(e) => setProjectForm({ ...projectForm, client_id: e.target.value || null })} className="form-input-custom text-sm py-2"><option value="">Unlinked</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}</select></div>
              <div><label className={LABEL_CLS}>Category</label><select value={projectForm.category || 'web-development'} onChange={(e) => setProjectForm({ ...projectForm, category: e.target.value as ClientProjectCategory })} className="form-input-custom text-sm py-2"><option value="web-development">Web Development</option><option value="lead-generation">Lead Generation</option><option value="data-research">Data Research</option><option value="maintenance">Maintenance</option><option value="custom">Custom</option></select></div>
              <div><label className={LABEL_CLS}>Status</label><select value={projectForm.status || 'planned'} onChange={(e) => setProjectForm({ ...projectForm, status: e.target.value as ClientProjectStatus })} className="form-input-custom text-sm py-2"><option value="planned">Planned</option><option value="in_progress">In Progress</option><option value="review">In Review</option><option value="completed">Completed</option><option value="on_hold">On Hold</option></select></div>
              <div><label className={LABEL_CLS}>Progress %</label><input type="number" min={0} max={100} value={projectForm.progress ?? 0} onChange={(e) => setProjectForm({ ...projectForm, progress: Number(e.target.value) })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Budget</label><input value={projectForm.budget || ''} onChange={(e) => setProjectForm({ ...projectForm, budget: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Deadline</label><input type="date" value={projectForm.deadline || ''} onChange={(e) => setProjectForm({ ...projectForm, deadline: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            </div>
            <div><label className={LABEL_CLS}>Summary</label><textarea rows={2} value={projectForm.summary || ''} onChange={(e) => setProjectForm({ ...projectForm, summary: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setProjectModalOpen(false)} className="btn-secondary text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">Save Project</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: TASK */}
      {taskModalOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setTaskModalOpen(false); }}>
          <form onSubmit={handleSaveTask} className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">{taskForm.id ? 'Edit Task' : 'Add Task'}</h2>
              <button type="button" onClick={() => setTaskModalOpen(false)} className="text-[#94A3B8] hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div><label className={LABEL_CLS}>Title *</label><input required value={taskForm.title || ''} onChange={(e) => setTaskForm({ ...taskForm, title: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div><label className={LABEL_CLS}>Priority</label><select value={taskForm.priority || 'medium'} onChange={(e) => setTaskForm({ ...taskForm, priority: e.target.value as TaskPriority })} className="form-input-custom text-sm py-2"><option value="urgent">Urgent</option><option value="high">High</option><option value="medium">Medium</option><option value="low">Low</option></select></div>
              <div><label className={LABEL_CLS}>Status</label><select value={taskForm.status || 'todo'} onChange={(e) => setTaskForm({ ...taskForm, status: e.target.value as TaskStatus })} className="form-input-custom text-sm py-2"><option value="todo">To Do</option><option value="in_progress">In Progress</option><option value="done">Done</option></select></div>
              <div><label className={LABEL_CLS}>Due Date</label><input type="date" value={taskForm.due_date || ''} onChange={(e) => setTaskForm({ ...taskForm, due_date: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className={LABEL_CLS}>Link Client</label><select value={taskForm.client_id || ''} onChange={(e) => setTaskForm({ ...taskForm, client_id: e.target.value || null })} className="form-input-custom text-sm py-2"><option value="">None</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}</select></div>
              <div><label className={LABEL_CLS}>Link Project</label><select value={taskForm.project_id || ''} onChange={(e) => setTaskForm({ ...taskForm, project_id: e.target.value || null })} className="form-input-custom text-sm py-2"><option value="">None</option>{crmProjects.map((p) => <option key={p.id} value={p.id}>{p.title}</option>)}</select></div>
            </div>
            <div><label className={LABEL_CLS}>Description</label><textarea rows={2} value={taskForm.description || ''} onChange={(e) => setTaskForm({ ...taskForm, description: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setTaskModalOpen(false)} className="btn-secondary text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">Save Task</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: INVOICE */}
      {invoiceModalOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setInvoiceModalOpen(false); }}>
          <form onSubmit={handleSaveInvoice} className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">{invoiceForm.id ? 'Edit Invoice' : 'Create Invoice'}</h2>
              <button type="button" onClick={() => setInvoiceModalOpen(false)} className="text-[#94A3B8] hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div><label className={LABEL_CLS}>Invoice #</label><input required value={invoiceForm.invoice_number || ''} onChange={(e) => setInvoiceForm({ ...invoiceForm, invoice_number: e.target.value })} className="form-input-custom text-sm py-2 font-mono" /></div>
              <div><label className={LABEL_CLS}>Client</label><select value={invoiceForm.client_id || ''} onChange={(e) => setInvoiceForm({ ...invoiceForm, client_id: e.target.value || null })} className="form-input-custom text-sm py-2"><option value="">No Client</option>{clients.map((c) => <option key={c.id} value={c.id}>{c.full_name}</option>)}</select></div>
              <div><label className={LABEL_CLS}>Status</label><select value={invoiceForm.status || 'draft'} onChange={(e) => setInvoiceForm({ ...invoiceForm, status: e.target.value as InvoiceStatus })} className="form-input-custom text-sm py-2"><option value="draft">Draft</option><option value="sent">Sent</option><option value="paid">Paid</option><option value="overdue">Overdue</option><option value="cancelled">Cancelled</option></select></div>
            </div>
            <div><label className={LABEL_CLS}>Invoice Title *</label><input required value={invoiceForm.title || ''} onChange={(e) => setInvoiceForm({ ...invoiceForm, title: e.target.value })} placeholder="Website Development Milestone 1" className="form-input-custom text-sm py-2" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
              <div><label className={LABEL_CLS}>Issue Date</label><input type="date" value={invoiceForm.issue_date || ''} onChange={(e) => setInvoiceForm({ ...invoiceForm, issue_date: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Due Date</label><input type="date" value={invoiceForm.due_date || ''} onChange={(e) => setInvoiceForm({ ...invoiceForm, due_date: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Tax %</label><input type="number" min={0} max={100} value={invoiceForm.tax_rate ?? settings.tax_rate} onChange={(e) => setInvoiceForm({ ...invoiceForm, tax_rate: Number(e.target.value) })} className="form-input-custom text-sm py-2" /></div>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between">
                <label className={LABEL_CLS}>Line Items</label>
                <button type="button" onClick={() => setLineItems((p) => [...p, { description: '', qty: 1, rate: 0 }])} className="text-xs text-[#22D3EE] hover:underline cursor-pointer">+ Add Row</button>
              </div>
              {lineItems.map((li, i) => (
                <div key={i} className="grid grid-cols-12 gap-2">
                  <input placeholder="Description" value={li.description} onChange={(e) => setLineItems((p) => p.map((x, idx) => idx === i ? { ...x, description: e.target.value } : x))} className="col-span-6 form-input-custom text-xs py-2" />
                  <input type="number" min={1} placeholder="Qty" value={li.qty} onChange={(e) => setLineItems((p) => p.map((x, idx) => idx === i ? { ...x, qty: Number(e.target.value) } : x))} className="col-span-2 form-input-custom text-xs py-2" />
                  <input type="number" min={0} placeholder="Rate" value={li.rate} onChange={(e) => setLineItems((p) => p.map((x, idx) => idx === i ? { ...x, rate: Number(e.target.value) } : x))} className="col-span-3 form-input-custom text-xs py-2" />
                  <button type="button" onClick={() => setLineItems((p) => p.length > 1 ? p.filter((_, idx) => idx !== i) : p)} className="col-span-1 text-rose-400 cursor-pointer flex items-center justify-center"><X className="w-4 h-4" /></button>
                </div>
              ))}
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setInvoiceModalOpen(false)} className="btn-secondary text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">Save Invoice</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: EXPENSE */}
      {expenseModalOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setExpenseModalOpen(false); }}>
          <form onSubmit={handleSaveExpense} className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-md p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">Add Expense</h2>
              <button type="button" onClick={() => setExpenseModalOpen(false)} className="text-[#94A3B8] hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div><label className={LABEL_CLS}>Title *</label><input required value={expenseForm.title || ''} onChange={(e) => setExpenseForm({ ...expenseForm, title: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="grid grid-cols-2 gap-3">
              <div><label className={LABEL_CLS}>Amount *</label><input required type="number" min={0} value={expenseForm.amount ?? ''} onChange={(e) => setExpenseForm({ ...expenseForm, amount: Number(e.target.value) })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Date</label><input type="date" value={expenseForm.expense_date || ''} onChange={(e) => setExpenseForm({ ...expenseForm, expense_date: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Category</label><select value={expenseForm.category || 'software'} onChange={(e) => setExpenseForm({ ...expenseForm, category: e.target.value })} className="form-input-custom text-sm py-2"><option value="software">Software</option><option value="hosting">Hosting / Domain</option><option value="marketing">Marketing</option><option value="contractor">Contractor</option><option value="other">Other</option></select></div>
              <div><label className={LABEL_CLS}>Vendor</label><input value={expenseForm.vendor || ''} onChange={(e) => setExpenseForm({ ...expenseForm, vendor: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setExpenseModalOpen(false)} className="btn-secondary text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">Save Expense</button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL: PORTFOLIO */}
      {portfolioModalOpen && (
        <div className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4" onClick={(e) => { if (e.target === e.currentTarget) setPortfolioModalOpen(false); }}>
          <form onSubmit={handleSavePortfolio} className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-xl max-h-[90vh] overflow-y-auto p-6 space-y-4">
            <div className="flex justify-between items-center pb-3 border-b border-white/[0.08]">
              <h2 className="text-lg font-bold text-white">{portfolioForm.id ? 'Edit Showcase' : 'Add Showcase'}</h2>
              <button type="button" onClick={() => setPortfolioModalOpen(false)} className="text-[#94A3B8] hover:text-white cursor-pointer"><X className="w-5 h-5" /></button>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className={LABEL_CLS}>Title *</label><input required value={portfolioForm.title || ''} onChange={(e) => setPortfolioForm({ ...portfolioForm, title: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Category</label><input value={portfolioForm.category || ''} onChange={(e) => setPortfolioForm({ ...portfolioForm, category: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            </div>
            <div><label className={LABEL_CLS}>Summary</label><textarea rows={2} value={portfolioForm.summary || ''} onChange={(e) => setPortfolioForm({ ...portfolioForm, summary: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div><label className={LABEL_CLS}>Challenge</label><textarea rows={2} value={portfolioForm.challenge || ''} onChange={(e) => setPortfolioForm({ ...portfolioForm, challenge: e.target.value })} className="form-input-custom text-sm py-2" /></div>
              <div><label className={LABEL_CLS}>Solution</label><textarea rows={2} value={portfolioForm.solution || ''} onChange={(e) => setPortfolioForm({ ...portfolioForm, solution: e.target.value })} className="form-input-custom text-sm py-2" /></div>
            </div>
            <div><label className={LABEL_CLS}>Deliverables (one per line)</label><textarea rows={3} value={deliverablesInput} onChange={(e) => setDeliverablesInput(e.target.value)} className="form-input-custom text-xs py-2 font-mono" /></div>
            <div><label className={LABEL_CLS}>Technologies (comma separated)</label><input value={techInput} onChange={(e) => setTechInput(e.target.value)} className="form-input-custom text-xs py-2 font-mono" /></div>
            <div className="flex flex-wrap gap-6 text-xs text-[#CBD5E1]">
              <label className="inline-flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={portfolioForm.published ?? true} onChange={(e) => setPortfolioForm({ ...portfolioForm, published: e.target.checked })} className="accent-[#06B6D4]" /> Published</label>
              <label className="inline-flex items-center gap-2 cursor-pointer"><input type="checkbox" checked={Boolean(portfolioForm.featured)} onChange={(e) => setPortfolioForm({ ...portfolioForm, featured: e.target.checked })} className="accent-[#10B981]" /> Featured</label>
            </div>
            <div className="flex justify-end gap-2">
              <button type="button" onClick={() => setPortfolioModalOpen(false)} className="btn-secondary text-xs py-2 px-4">Cancel</button>
              <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">Save Showcase</button>
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
