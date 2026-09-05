'use client';

import React, { useState, useTransition } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/navigation';
import {
  Download,
  Search,
  LogOut,
  ExternalLink,
  Plus,
  Trash2,
  Edit,
  X,
  MessageSquare,
  Sparkles,
} from 'lucide-react';
import { updateLeadStatusAction, addLeadNoteAction } from '@/actions/admin-leads';
import { upsertPortfolioProject, deletePortfolioProject } from '@/actions/portfolio';
import { LeadStatus, LeadPriority } from '@/lib/supabase/types';
import { VerifiedProject } from '@/lib/config/site';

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
  adminEmail: string;
  isDemoMode: boolean;
  initialActivities?: ActivityItem[];
  initialNotes?: NoteItem[];
}

export default function AdminDashboard({
  initialLeads,
  initialProjects,
  adminEmail,
  isDemoMode,
  initialActivities = [],
  initialNotes = [],
}: AdminDashboardProps) {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState<'leads' | 'analytics' | 'portfolio'>('leads');

  // Leads state
  const [leads, setLeads] = useState<LeadItem[]>(initialLeads);
  const [selectedLead, setSelectedLead] = useState<LeadItem | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('all');
  const [priorityFilter, setPriorityFilter] = useState<string>('all');

  // Notes and Activity states for selected lead
  const [notes, setNotes] = useState<NoteItem[]>(initialNotes);
  const [newNoteText, setNewNoteText] = useState('');
  const [activities, setActivities] = useState<ActivityItem[]>(initialActivities);

  // Portfolio state
  const [projects, setProjects] = useState<VerifiedProject[]>(initialProjects);
  const [editingProject, setEditingProject] = useState<Partial<VerifiedProject> | null>(null);
  const [showProjectModal, setShowProjectModal] = useState(false);

  const [isPending, startTransition] = useTransition();

  // Filter leads
  const filteredLeads = leads.filter(l => {
    const matchesSearch =
      searchTerm.trim() === '' ||
      l.full_name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      l.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (l.company_name && l.company_name.toLowerCase().includes(searchTerm.toLowerCase())) ||
      l.project_description.toLowerCase().includes(searchTerm.toLowerCase());

    const matchesStatus = statusFilter === 'all' || l.status === statusFilter;
    const matchesPriority = priorityFilter === 'all' || l.priority === priorityFilter;

    return matchesSearch && matchesStatus && matchesPriority;
  });

  // Calculate stats
  const totalLeadsCount = leads.length;
  const newLeadsCount = leads.filter(l => l.status === 'new').length;
  const qualifiedCount = leads.filter(l => l.status === 'qualified' || l.status === 'proposal_sent').length;
  const highPriorityCount = leads.filter(l => l.priority === 'urgent' || l.priority === 'high').length;
  const wonCount = leads.filter(l => l.status === 'won').length;
  const conversionRate = totalLeadsCount > 0 ? ((wonCount / totalLeadsCount) * 100).toFixed(1) : '0.0';

  // Handle lead status update
  const handleUpdateStatus = async (leadId: string, newStatus: LeadStatus) => {
    startTransition(async () => {
      const res = await updateLeadStatusAction(leadId, newStatus);
      if (res.success) {
        setLeads(prev => prev.map(l => (l.id === leadId ? { ...l, status: newStatus } : l)));
        if (selectedLead && selectedLead.id === leadId) {
          setSelectedLead(prev => (prev ? { ...prev, status: newStatus } : null));
        }
        setActivities(prev => [
          {
            id: 'act-' + Date.now(),
            lead_id: leadId,
            activity_type: 'status_change',
            description: `Status updated to ${newStatus}`,
            created_at: new Date().toISOString(),
          },
          ...prev,
        ]);
      }
    });
  };

  // Handle adding an internal note
  const handleAddNote = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedLead || !newNoteText.trim()) return;

    startTransition(async () => {
      const res = await addLeadNoteAction(selectedLead.id, newNoteText.trim());
      if (res.success) {
        const addedNote: NoteItem = {
          id: 'note-' + Date.now(),
          lead_id: selectedLead.id,
          note: newNoteText.trim(),
          created_by: adminEmail || 'Admin',
          created_at: new Date().toISOString(),
        };
        setNotes(prev => [addedNote, ...prev]);
        setNewNoteText('');
      }
    });
  };

  // Handle project save
  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject?.title) return;

    startTransition(async () => {
      const res = await upsertPortfolioProject(editingProject);
      if (res.success) {
        const updatedProject: VerifiedProject = {
          id: editingProject.id || 'proj-' + Date.now(),
          slug: editingProject.slug || editingProject.title!.toLowerCase().replace(/[^a-z0-9]+/g, '-'),
          title: editingProject.title!,
          category: editingProject.category || 'Web Systems',
          projectType: editingProject.projectType || 'Concept Project / Product Demo',
          summary: editingProject.summary || '',
          challenge: editingProject.challenge || '',
          solution: editingProject.solution || '',
          deliverables: editingProject.deliverables || [],
          technologies: editingProject.technologies || [],
          featured: Boolean(editingProject.featured),
          published: editingProject.published ?? true,
          liveUrl: editingProject.liveUrl,
        };

        setProjects(prev => {
          const idx = prev.findIndex(p => p.id === updatedProject.id);
          if (idx >= 0) {
            const next = [...prev];
            next[idx] = updatedProject;
            return next;
          }
          return [updatedProject, ...prev];
        });

        setShowProjectModal(false);
        setEditingProject(null);
      }
    });
  };

  const handleDeleteProject = async (id: string) => {
    if (!confirm('Are you sure you want to remove this project?')) return;
    startTransition(async () => {
      const res = await deletePortfolioProject(id);
      if (res.success) {
        setProjects(prev => prev.filter(p => p.id !== id));
      }
    });
  };

  const handleLogout = async () => {
    try {
      const { createClientBrowser } = await import('@/lib/supabase/client');
      const supabase = createClientBrowser();
      if (supabase) {
        await supabase.auth.signOut();
      }
      router.push('/');
    } catch {
      router.push('/');
    }
  };

  return (
    <div className="min-h-screen bg-[#070A11] text-[#F8FAFC]">
      {/* Top Banner if in Demo Mode */}
      {isDemoMode && (
        <div className="bg-[#151D30] border-b border-[#06B6D4]/30 px-6 py-2.5 text-xs text-[#94A3B8] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-[#06B6D4] animate-ping" />
            <span className="font-semibold text-white">Preview Demonstration Mode:</span>
            <span>Cloud Supabase database is unconfigured. Showing local memory state.</span>
          </div>
          <span className="text-[11px] font-mono text-[#64748B]">All actions functional</span>
        </div>
      )}

      {/* Admin Top Navigation */}
      <header className="bg-[#0B0F19] border-b border-[#1F2937] sticky top-0 z-30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-3.5 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <Link href="/" className="flex items-center gap-2.5">
              <div className="w-7 h-7 rounded-md bg-[#111827] border border-[#1F2937] flex items-center justify-center">
                <Image src="/logo.png" alt="Kelvyra" width={22} height={22} className="object-contain" />
              </div>
              <span className="font-extrabold text-sm tracking-tight text-white">KELVYRA CONSOLE</span>
            </Link>

            <div className="hidden sm:flex items-center gap-1 bg-[#111827] p-1 rounded-lg border border-[#1F2937] text-xs">
              <button
                type="button"
                onClick={() => setActiveTab('leads')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                  activeTab === 'leads' ? 'bg-[#06B6D4] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Lead Pipeline ({leads.length})
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('analytics')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                  activeTab === 'analytics' ? 'bg-[#06B6D4] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Analytics &amp; Metrics
              </button>
              <button
                type="button"
                onClick={() => setActiveTab('portfolio')}
                className={`px-3 py-1.5 rounded-md font-medium transition-colors ${
                  activeTab === 'portfolio' ? 'bg-[#06B6D4] text-white' : 'text-[#94A3B8] hover:text-white'
                }`}
              >
                Portfolio Manager ({projects.length})
              </button>
            </div>
          </div>

          <div className="flex items-center gap-3">
            <span className="text-xs text-[#64748B] hidden md:inline-block font-mono">
              {adminEmail}
            </span>
            <Link
              href="/"
              target="_blank"
              className="text-xs text-[#94A3B8] hover:text-white flex items-center gap-1 px-2.5 py-1.5 rounded bg-[#111827] border border-[#1F2937]"
            >
              <span>Public Site</span>
              <ExternalLink className="w-3 h-3" />
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="text-xs text-red-400 hover:text-red-300 flex items-center gap-1 px-2.5 py-1.5 rounded bg-red-950/20 border border-red-900/30"
            >
              <LogOut className="w-3 h-3" />
              <span>Exit</span>
            </button>
          </div>
        </div>
      </header>

      {/* Main Admin Content Container */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* TAB 1: LEAD PIPELINE */}
        {activeTab === 'leads' && (
          <div className="space-y-6">
            {/* Quick KPI Bar */}
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-6 gap-3">
              <div className="bg-[#0B0F19] border border-[#1F2937] p-3.5 rounded-xl">
                <span className="text-[11px] font-semibold text-[#64748B] uppercase">Total Inbound</span>
                <div className="text-2xl font-bold text-white mt-1">{totalLeadsCount}</div>
              </div>
              <div className="bg-[#0B0F19] border border-[#1F2937] p-3.5 rounded-xl">
                <span className="text-[11px] font-semibold text-[#06B6D4] uppercase">New Triage</span>
                <div className="text-2xl font-bold text-white mt-1">{newLeadsCount}</div>
              </div>
              <div className="bg-[#0B0F19] border border-[#1F2937] p-3.5 rounded-xl">
                <span className="text-[11px] font-semibold text-[#10B981] uppercase">Qualified</span>
                <div className="text-2xl font-bold text-white mt-1">{qualifiedCount}</div>
              </div>
              <div className="bg-[#0B0F19] border border-[#1F2937] p-3.5 rounded-xl">
                <span className="text-[11px] font-semibold text-amber-400 uppercase">High/Urgent</span>
                <div className="text-2xl font-bold text-white mt-1">{highPriorityCount}</div>
              </div>
              <div className="bg-[#0B0F19] border border-[#1F2937] p-3.5 rounded-xl">
                <span className="text-[11px] font-semibold text-emerald-400 uppercase">Deals Won</span>
                <div className="text-2xl font-bold text-white mt-1">{wonCount}</div>
              </div>
              <div className="bg-[#0B0F19] border border-[#1F2937] p-3.5 rounded-xl">
                <span className="text-[11px] font-semibold text-[#64748B] uppercase">Win Ratio</span>
                <div className="text-2xl font-bold text-white mt-1">{conversionRate}%</div>
              </div>
            </div>

            {/* Filter & Action Controls */}
            <div className="bg-[#0B0F19] border border-[#1F2937] p-4 rounded-xl flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-3">
              <div className="flex flex-1 items-center gap-3">
                <div className="relative flex-1 max-w-sm">
                  <Search className="w-4 h-4 text-[#64748B] absolute left-3 top-1/2 -translate-y-1/2" />
                  <input
                    type="text"
                    placeholder="Search name, email, company..."
                    value={searchTerm}
                    onChange={e => setSearchTerm(e.target.value)}
                    className="w-full bg-[#111827] border border-[#1F2937] text-xs text-white rounded-lg pl-9 pr-3 py-2 focus:outline-none focus:border-[#06B6D4]"
                  />
                </div>

                <select
                  value={statusFilter}
                  onChange={e => setStatusFilter(e.target.value)}
                  className="bg-[#111827] border border-[#1F2937] text-xs text-white rounded-lg px-3 py-2 cursor-pointer focus:outline-none focus:border-[#06B6D4]"
                >
                  <option value="all">All Statuses</option>
                  <option value="new">New</option>
                  <option value="contacted">Contacted</option>
                  <option value="qualified">Qualified</option>
                  <option value="proposal_sent">Proposal Sent</option>
                  <option value="won">Won</option>
                  <option value="lost">Lost</option>
                  <option value="archived">Archived</option>
                </select>

                <select
                  value={priorityFilter}
                  onChange={e => setPriorityFilter(e.target.value)}
                  className="bg-[#111827] border border-[#1F2937] text-xs text-white rounded-lg px-3 py-2 cursor-pointer focus:outline-none focus:border-[#06B6D4]"
                >
                  <option value="all">All Priorities</option>
                  <option value="urgent">Urgent</option>
                  <option value="high">High</option>
                  <option value="medium">Medium</option>
                  <option value="low">Low</option>
                </select>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href="/api/leads/export"
                  download
                  className="btn-secondary text-xs py-2 px-3.5 flex items-center gap-1.5"
                >
                  <Download className="w-3.5 h-3.5" />
                  <span>Export CSV (Sanitized)</span>
                </a>
              </div>
            </div>

            {/* Leads Table */}
            <div className="bg-[#0B0F19] border border-[#1F2937] rounded-xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs">
                  <thead className="bg-[#111827] text-[#64748B] uppercase font-mono tracking-wider border-b border-[#1F2937]">
                    <tr>
                      <th className="p-3.5">Score</th>
                      <th className="p-3.5">Prospect &amp; Company</th>
                      <th className="p-3.5">Requested Scope</th>
                      <th className="p-3.5">Budget / Timeline</th>
                      <th className="p-3.5">Status</th>
                      <th className="p-3.5">Received</th>
                      <th className="p-3.5 text-right">Action</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[#1F2937]">
                    {filteredLeads.length === 0 ? (
                      <tr>
                        <td colSpan={7} className="p-8 text-center text-[#64748B]">
                          No leads match the current filters.
                        </td>
                      </tr>
                    ) : (
                      filteredLeads.map(lead => (
                        <tr
                          key={lead.id}
                          className="hover:bg-[#111827]/50 cursor-pointer transition-colors"
                          onClick={() => setSelectedLead(lead)}
                        >
                          {/* Score Badge */}
                          <td className="p-3.5 whitespace-nowrap">
                            <div className="flex items-center gap-2">
                              <span
                                className={`font-mono font-bold text-sm px-2 py-0.5 rounded ${
                                  lead.score >= 80
                                    ? 'bg-emerald-950/60 text-emerald-400 border border-emerald-800/40'
                                    : lead.score >= 50
                                    ? 'bg-sky-950/60 text-sky-400 border border-sky-800/40'
                                    : 'bg-slate-900 text-slate-400 border border-slate-800'
                                }`}
                              >
                                {lead.score}
                              </span>
                              <span className="text-[10px] uppercase text-[#64748B]">
                                {lead.priority}
                              </span>
                            </div>
                          </td>

                          {/* Prospect Identity */}
                          <td className="p-3.5">
                            <div className="font-semibold text-white">{lead.full_name}</div>
                            <div className="text-[11px] text-[#94A3B8]">{lead.email}</div>
                            {lead.company_name && (
                              <div className="text-[10px] text-[#64748B]">{lead.company_name}</div>
                            )}
                          </td>

                          {/* Requested Scope */}
                          <td className="p-3.5">
                            <div className="text-white max-w-xs truncate">
                              {lead.service_interests.join(', ')}
                            </div>
                          </td>

                          {/* Budget & Timeline */}
                          <td className="p-3.5 whitespace-nowrap">
                            <div className="text-white font-medium">{lead.budget_range}</div>
                            <div className="text-[11px] text-[#64748B]">{lead.timeline}</div>
                          </td>

                          {/* Status */}
                          <td className="p-3.5 whitespace-nowrap" onClick={e => e.stopPropagation()}>
                            <select
                              value={lead.status}
                              onChange={e => handleUpdateStatus(lead.id, e.target.value as LeadStatus)}
                              className={`text-[11px] font-medium rounded px-2 py-1 border cursor-pointer ${
                                lead.status === 'won'
                                  ? 'bg-emerald-950/50 text-emerald-300 border-emerald-800'
                                  : lead.status === 'qualified'
                                  ? 'bg-sky-950/50 text-sky-300 border-sky-800'
                                  : lead.status === 'new'
                                  ? 'bg-cyan-950/50 text-cyan-300 border-cyan-800'
                                  : 'bg-[#111827] text-[#94A3B8] border-[#1F2937]'
                              }`}
                            >
                              <option value="new">New</option>
                              <option value="contacted">Contacted</option>
                              <option value="qualified">Qualified</option>
                              <option value="proposal_sent">Proposal Sent</option>
                              <option value="won">Won</option>
                              <option value="lost">Lost</option>
                              <option value="archived">Archived</option>
                            </select>
                          </td>

                          {/* Timestamp */}
                          <td className="p-3.5 text-[#64748B] whitespace-nowrap text-[11px]">
                            {new Date(lead.created_at).toLocaleDateString()}
                          </td>

                          {/* Action Button */}
                          <td className="p-3.5 text-right whitespace-nowrap">
                            <button
                              type="button"
                              onClick={() => setSelectedLead(lead)}
                              className="text-xs text-[#06B6D4] hover:underline"
                            >
                              Inspect &rarr;
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* TAB 2: ANALYTICS & METRICS */}
        {activeTab === 'analytics' && (
          <div className="space-y-8">
            <div className="bg-[#0B0F19] border border-[#1F2937] rounded-2xl p-6 sm:p-8">
              <h3 className="text-lg font-bold text-white mb-2">Lead Intake Intelligence</h3>
              <p className="text-xs text-[#94A3B8] mb-6">
                Deterministic telemetry tracking qualification readiness, average fit scores, and pipeline velocity.
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
                  <span className="text-xs text-[#64748B] block mb-1">Average Lead Score</span>
                  <div className="text-3xl font-extrabold text-white">
                    {leads.length > 0
                      ? Math.round(leads.reduce((sum, l) => sum + l.score, 0) / leads.length)
                      : 0}{' '}
                    <span className="text-sm font-normal text-[#64748B]">/ 100</span>
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-2">
                    Evaluated across budget fit, specification depth, and timeline.
                  </p>
                </div>

                <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
                  <span className="text-xs text-[#64748B] block mb-1">Lead Conversion Rate</span>
                  <div className="text-3xl font-extrabold text-emerald-400">
                    {conversionRate}%
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-2">
                    Ratio of inbound inquiries successfully closed as active projects.
                  </p>
                </div>

                <div className="bg-[#111827] p-5 rounded-xl border border-[#1F2937]">
                  <span className="text-xs text-[#64748B] block mb-1">Active High-Fit Pipeline</span>
                  <div className="text-3xl font-extrabold text-[#06B6D4]">
                    {highPriorityCount} Leads
                  </div>
                  <p className="text-xs text-[#94A3B8] mt-2">
                    Priority inquiries requiring active technical scoping.
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* TAB 3: PORTFOLIO MANAGER */}
        {activeTab === 'portfolio' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div>
                <h3 className="text-lg font-bold text-white">Portfolio Builds ({projects.length})</h3>
                <p className="text-xs text-[#94A3B8]">
                  Manage case studies showcased on the public /work page.
                </p>
              </div>
              <button
                type="button"
                onClick={() => {
                  setEditingProject({
                    title: '',
                    slug: '',
                    category: 'Web Systems',
                    summary: '',
                    challenge: '',
                    solution: '',
                    deliverables: [],
                    technologies: [],
                    featured: false,
                    published: true,
                  });
                  setShowProjectModal(true);
                }}
                className="btn-primary text-xs py-2 px-3.5 flex items-center gap-1.5"
              >
                <Plus className="w-3.5 h-3.5" />
                <span>Add Case Study</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {projects.map(proj => (
                <div
                  key={proj.id}
                  className="bg-[#0B0F19] border border-[#1F2937] rounded-xl p-5 flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-2">
                      <span className="text-xs font-mono text-[#06B6D4] bg-[#06B6D4]/10 px-2 py-0.5 rounded">
                        {proj.category}
                      </span>
                      <div className="flex items-center gap-2">
                        {proj.featured && (
                          <span className="text-[10px] text-emerald-400 bg-emerald-950/40 px-2 py-0.5 rounded">
                            Featured
                          </span>
                        )}
                        <span
                          className={`text-[10px] px-2 py-0.5 rounded ${
                            proj.published ? 'text-sky-400 bg-sky-950/40' : 'text-slate-400 bg-slate-900'
                          }`}
                        >
                          {proj.published ? 'Published' : 'Draft'}
                        </span>
                      </div>
                    </div>

                    <h4 className="text-base font-bold text-white mb-1">{proj.title}</h4>
                    <p className="text-xs text-[#94A3B8] line-clamp-2 mb-3">{proj.summary}</p>
                  </div>

                  <div className="pt-3 border-t border-[#1F2937] flex items-center justify-between text-xs">
                    <div className="flex items-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          setEditingProject(proj);
                          setShowProjectModal(true);
                        }}
                        className="text-[#06B6D4] hover:underline flex items-center gap-1"
                      >
                        <Edit className="w-3.5 h-3.5" />
                        <span>Edit</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleDeleteProject(proj.id)}
                        className="text-red-400 hover:underline flex items-center gap-1 ml-3"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                        <span>Delete</span>
                      </button>
                    </div>

                    {proj.liveUrl && (
                      <a
                        href={proj.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-[#64748B] hover:text-white"
                      >
                        Live Link &rarr;
                      </a>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>

      {/* LEAD DETAIL MODAL */}
      {selectedLead && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl w-full max-w-3xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setSelectedLead(null)}
              className="absolute top-5 right-5 text-[#64748B] hover:text-white p-1 rounded-md"
            >
              <X className="w-5 h-5" />
            </button>

            {/* Header: Name, Score & Priority */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-[#1F2937] mb-6">
              <div>
                <div className="flex items-center gap-2 text-xs font-mono text-[#64748B] mb-1">
                  <span>LEAD ID: {selectedLead.id.slice(0, 8)}...</span>
                  <span>&bull;</span>
                  <span>{new Date(selectedLead.created_at).toLocaleString()}</span>
                </div>
                <h3 className="text-2xl font-bold text-white">{selectedLead.full_name}</h3>
                <div className="text-sm text-[#06B6D4]">{selectedLead.email}</div>
              </div>

              <div className="flex items-center gap-3">
                <div className="bg-[#111827] border border-[#1F2937] px-4 py-2 rounded-xl text-center">
                  <span className="text-[10px] uppercase tracking-wider text-[#64748B] block">
                    Score
                  </span>
                  <span className="text-2xl font-black text-white">{selectedLead.score}</span>
                </div>
                <div className="bg-[#111827] border border-[#1F2937] px-4 py-2 rounded-xl text-center">
                  <span className="text-[10px] uppercase tracking-wider text-[#64748B] block">
                    Priority
                  </span>
                  <span className="text-xs font-bold uppercase text-[#06B6D4]">
                    {selectedLead.priority}
                  </span>
                </div>
              </div>
            </div>

            {/* Status Selector */}
            <div className="bg-[#111827] p-4 rounded-xl border border-[#1F2937] mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <span className="text-xs font-semibold text-white">Pipeline Status:</span>
              <div className="flex flex-wrap gap-2">
                {(['new', 'contacted', 'qualified', 'proposal_sent', 'won', 'lost', 'archived'] as LeadStatus[]).map(
                  st => (
                    <button
                      key={st}
                      type="button"
                      onClick={() => handleUpdateStatus(selectedLead.id, st)}
                      className={`text-xs px-3 py-1.5 rounded-lg border transition-colors ${
                        selectedLead.status === st
                          ? 'bg-[#06B6D4] text-white border-[#06B6D4] font-semibold'
                          : 'bg-[#0E1526] text-[#94A3B8] border-[#1F2937] hover:border-[#374151]'
                      }`}
                    >
                      {st.replace('_', ' ')}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* AI Summary / Deterministic Summary */}
            {selectedLead.ai_summary && (
              <div className="bg-[#151D30] border border-[#06B6D4]/40 rounded-xl p-4 mb-6">
                <div className="flex items-center gap-2 text-xs font-bold text-[#06B6D4] uppercase mb-1">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Executive Lead Triage Assessment</span>
                </div>
                <p className="text-xs text-[#E2E8F0] leading-relaxed">
                  {selectedLead.ai_summary}
                </p>
              </div>
            )}

            {/* Inquiry Specifications */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs mb-6">
              <div className="bg-[#111827] p-4 rounded-xl border border-[#1F2937]">
                <span className="text-[#64748B] block mb-1">Company / Organization</span>
                <span className="text-white font-medium">
                  {selectedLead.company_name || 'Not specified'}
                </span>
              </div>

              <div className="bg-[#111827] p-4 rounded-xl border border-[#1F2937]">
                <span className="text-[#64748B] block mb-1">Existing Website</span>
                {selectedLead.website_url ? (
                  <a
                    href={selectedLead.website_url.startsWith('http') ? selectedLead.website_url : `https://${selectedLead.website_url}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#06B6D4] hover:underline"
                  >
                    {selectedLead.website_url}
                  </a>
                ) : (
                  <span className="text-[#64748B]">None provided</span>
                )}
              </div>

              <div className="bg-[#111827] p-4 rounded-xl border border-[#1F2937]">
                <span className="text-[#64748B] block mb-1">Budget Tier</span>
                <span className="text-white font-medium">{selectedLead.budget_range}</span>
              </div>

              <div className="bg-[#111827] p-4 rounded-xl border border-[#1F2937]">
                <span className="text-[#64748B] block mb-1">Target Timeline</span>
                <span className="text-white font-medium">{selectedLead.timeline}</span>
              </div>
            </div>

            {/* Project Requirements Full Text */}
            <div className="bg-[#111827] p-4 rounded-xl border border-[#1F2937] mb-6">
              <span className="text-xs font-semibold text-[#CBD5E1] block mb-2 uppercase tracking-wider">
                Full Project Scope &amp; Specifications
              </span>
              <p className="text-xs text-white whitespace-pre-wrap leading-relaxed">
                {selectedLead.project_description}
              </p>
            </div>

            {/* Internal Notes Section */}
            <div className="border-t border-[#1F2937] pt-6 mb-6">
              <h4 className="text-sm font-bold text-white mb-3 flex items-center gap-2">
                <MessageSquare className="w-4 h-4 text-[#06B6D4]" />
                <span>Internal Notes ({notes.filter(n => n.lead_id === selectedLead.id).length})</span>
              </h4>

              <form onSubmit={handleAddNote} className="mb-4">
                <div className="flex gap-2">
                  <input
                    type="text"
                    placeholder="Add an internal observation, next steps, or quote details..."
                    value={newNoteText}
                    onChange={e => setNewNoteText(e.target.value)}
                    className="flex-1 bg-[#111827] border border-[#1F2937] text-xs text-white rounded-lg px-3 py-2 focus:outline-none focus:border-[#06B6D4]"
                  />
                  <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-4">
                    <span>Add Note</span>
                  </button>
                </div>
              </form>

              <div className="space-y-2 max-h-40 overflow-y-auto">
                {notes.filter(n => n.lead_id === selectedLead.id).map(note => (
                  <div key={note.id} className="bg-[#111827] p-3 rounded-lg text-xs border border-[#1F2937]">
                    <div className="flex items-center justify-between text-[10px] text-[#64748B] mb-1">
                      <span>{note.created_by}</span>
                      <span>{new Date(note.created_at).toLocaleString()}</span>
                    </div>
                    <p className="text-white">{note.note}</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Activity Timeline */}
            <div className="border-t border-[#1F2937] pt-6">
              <h4 className="text-sm font-bold text-white mb-3">Activity History</h4>
              <div className="space-y-2 max-h-32 overflow-y-auto text-xs">
                {activities.filter(a => a.lead_id === selectedLead.id).length === 0 ? (
                  <div className="text-[#64748B] text-xs">Inquiry received. Initial qualification generated.</div>
                ) : (
                  activities
                    .filter(a => a.lead_id === selectedLead.id)
                    .map(act => (
                      <div key={act.id} className="flex items-center justify-between bg-[#111827] p-2.5 rounded-lg border border-[#1F2937]">
                        <span className="text-[#94A3B8]">{act.description}</span>
                        <span className="text-[10px] text-[#64748B]">{new Date(act.created_at).toLocaleTimeString()}</span>
                      </div>
                    ))
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* PORTFOLIO PROJECT EDIT MODAL */}
      {showProjectModal && editingProject && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
          <div className="bg-[#0D1322] border border-[#1E293B] rounded-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto p-6 sm:p-8 shadow-2xl relative">
            <button
              type="button"
              onClick={() => setShowProjectModal(false)}
              className="absolute top-5 right-5 text-[#64748B] hover:text-white"
            >
              <X className="w-5 h-5" />
            </button>

            <h3 className="text-xl font-bold text-white mb-4">
              {editingProject.id ? 'Edit Case Study' : 'Add New Case Study'}
            </h3>

            <form onSubmit={handleSaveProject} className="space-y-4 text-xs">
              <div>
                <label className="block text-[#94A3B8] font-semibold mb-1">Project Title *</label>
                <input
                  type="text"
                  required
                  value={editingProject.title || ''}
                  onChange={e => setEditingProject({ ...editingProject, title: e.target.value })}
                  className="w-full bg-[#111827] border border-[#1F2937] text-white p-2.5 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#94A3B8] font-semibold mb-1">Category</label>
                  <input
                    type="text"
                    value={editingProject.category || ''}
                    onChange={e => setEditingProject({ ...editingProject, category: e.target.value })}
                    placeholder="e.g. AI Systems, Clinical Platform"
                    className="w-full bg-[#111827] border border-[#1F2937] text-white p-2.5 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[#94A3B8] font-semibold mb-1">Live URL</label>
                  <input
                    type="text"
                    value={editingProject.liveUrl || ''}
                    onChange={e => setEditingProject({ ...editingProject, liveUrl: e.target.value })}
                    placeholder="https://example.com"
                    className="w-full bg-[#111827] border border-[#1F2937] text-white p-2.5 rounded-lg"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[#94A3B8] font-semibold mb-1">Summary *</label>
                <textarea
                  rows={2}
                  required
                  value={editingProject.summary || ''}
                  onChange={e => setEditingProject({ ...editingProject, summary: e.target.value })}
                  className="w-full bg-[#111827] border border-[#1F2937] text-white p-2.5 rounded-lg"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-[#94A3B8] font-semibold mb-1">Business Challenge</label>
                  <textarea
                    rows={3}
                    value={editingProject.challenge || ''}
                    onChange={e => setEditingProject({ ...editingProject, challenge: e.target.value })}
                    className="w-full bg-[#111827] border border-[#1F2937] text-white p-2.5 rounded-lg"
                  />
                </div>
                <div>
                  <label className="block text-[#94A3B8] font-semibold mb-1">Engineered Solution</label>
                  <textarea
                    rows={3}
                    value={editingProject.solution || ''}
                    onChange={e => setEditingProject({ ...editingProject, solution: e.target.value })}
                    className="w-full bg-[#111827] border border-[#1F2937] text-white p-2.5 rounded-lg"
                  />
                </div>
              </div>

              <div className="flex items-center gap-6 pt-2">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.featured || false}
                    onChange={e => setEditingProject({ ...editingProject, featured: e.target.checked })}
                    className="rounded border-[#1F2937] text-[#06B6D4]"
                  />
                  <span className="text-white">Featured Project</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={editingProject.published ?? true}
                    onChange={e => setEditingProject({ ...editingProject, published: e.target.checked })}
                    className="rounded border-[#1F2937] text-[#06B6D4]"
                  />
                  <span className="text-white">Published on Website</span>
                </label>
              </div>

              <div className="pt-4 border-t border-[#1F2937] flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setShowProjectModal(false)}
                  className="btn-secondary text-xs py-2 px-4"
                >
                  Cancel
                </button>
                <button type="submit" disabled={isPending} className="btn-primary text-xs py-2 px-5">
                  <span>Save Case Study</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
