import { LeadStatus, LeadPriority } from '@/lib/supabase/types';

export interface StoredLead {
  id: string;
  full_name: string;
  email: string;
  phone: string | null;
  company_name: string | null;
  website_url: string | null;
  service_interests: string[];
  budget_range: string;
  timeline: string;
  business_challenge: string | null;
  project_description: string;
  referral_source: string | null;
  privacy_consent: boolean;
  status: LeadStatus;
  score: number;
  priority: LeadPriority;
  scoring_reasons: string[];
  ai_summary: string | null;
  assigned_to: string | null;
  created_at: string;
  updated_at: string;
}

export interface StoredActivity {
  id: string;
  lead_id: string;
  activity_type: string;
  description: string;
  metadata?: Record<string, unknown>;
  created_at: string;
}

export interface StoredNote {
  id: string;
  lead_id: string;
  note: string;
  created_by: string;
  created_at: string;
}

// Initial demo leads for when Supabase is not yet provisioned
const initialMockLeads: StoredLead[] = [
  {
    id: 'lead-preview-001',
    full_name: 'Ananya Sharma',
    email: 'ananya@finflowtech.io',
    phone: '+91 98765 43210',
    company_name: 'FinFlow Technologies',
    website_url: 'https://finflowtech.io',
    service_interests: ['Custom Web Development', 'Backend Architecture & API Engineering'],
    budget_range: '$6,000 - $12,000 (₹5L - ₹10L)',
    timeline: '1 - 2 Months',
    business_challenge: 'Legacy microservices struggling with latency spikes during end-of-quarter volume surges.',
    project_description: 'We need to re-architect our investor reporting portal with Next.js 15, edge caching, and real-time ledger data streams.',
    referral_source: 'LinkedIn',
    privacy_consent: true,
    status: 'qualified',
    score: 88,
    priority: 'high',
    scoring_reasons: [
      'High-intent enterprise budget tier ($6k - $12k)',
      'Specific 1-2 month timeline',
      'Detailed technical challenge provided',
      'Corporate email domain validated',
    ],
    ai_summary: 'Fintech client seeking performance overhaul and sub-second data streaming for financial reports. Tactical next step: Schedule scoping architecture session.',
    assigned_to: 'Kelvyra Engineering',
    created_at: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 24 * 2).toISOString(),
  },
  {
    id: 'lead-preview-002',
    full_name: 'Marcus Vance',
    email: 'marcus@vancecapital.co',
    phone: '+1 415 555 0192',
    company_name: 'Vance Capital Partners',
    website_url: 'https://vancecapital.co',
    service_interests: ['AI & Intelligent Agent Systems', 'Custom Web Development'],
    budget_range: '$12,000+ (₹10L+)',
    timeline: 'Immediate (< 2 Weeks)',
    business_challenge: 'Manual due diligence reading 200+ page PDF prospectuses is taking analysts 4 days per deal.',
    project_description: 'Autonomous document triage pipeline using Gemini embeddings to extract deal covenant risks and generate instant investment memorandums.',
    referral_source: 'Direct Search',
    privacy_consent: true,
    status: 'new',
    score: 96,
    priority: 'urgent',
    scoring_reasons: [
      'Top-tier budget ($12k+)',
      'Immediate delivery timeline (< 2 weeks)',
      'High-impact AI agent requirement',
      'Senior decision maker profile',
    ],
    ai_summary: 'Private equity firm urgently automating deal memo risk extraction with high readiness. Tactical next step: Send NDA and executive proposal within 6 hours.',
    assigned_to: 'Kelvyra Engineering',
    created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 5).toISOString(),
  },
  {
    id: 'lead-preview-003',
    full_name: 'Priya Mehta',
    email: 'priya@mehta-retail.com',
    phone: null,
    company_name: 'Mehta Luxury Goods',
    website_url: 'https://mehta-retail.com',
    service_interests: ['WebGL & 3D Web Experiences'],
    budget_range: '$3,000 - $6,000 (₹2.5L - ₹5L)',
    timeline: '2 - 3 Months',
    business_challenge: 'Product returns are elevated due to customers unable to inspect jewelry dimensions accurately online.',
    project_description: 'Interactive 3D configurator with Three.js allowing real-time gemstone customization and lighting reflection physics.',
    referral_source: 'Referral',
    privacy_consent: true,
    status: 'contacted',
    score: 72,
    priority: 'medium',
    scoring_reasons: [
      'Established brand with 3D visualization focus',
      'Realistic 2-3 month timeline',
      'Standard budget alignment ($3k - $6k)',
    ],
    ai_summary: 'E-commerce luxury brand seeking WebGL 3D jewelry visualizer to reduce return friction. Tactical next step: Share WebGL demo portfolio and quote.',
    assigned_to: null,
    created_at: new Date(Date.now() - 3600000 * 48).toISOString(),
    updated_at: new Date(Date.now() - 3600000 * 24).toISOString(),
  },
];

// In-memory store persistent during node server execution
const memoryStore = {
  leads: [...initialMockLeads],
  activities: [
    {
      id: 'act-1',
      lead_id: 'lead-preview-002',
      activity_type: 'created',
      description: 'Inbound inquiry received via Start a Project form. Initial score: 96/100 (URGENT).',
      created_at: new Date(Date.now() - 3600000 * 5).toISOString(),
    },
    {
      id: 'act-2',
      lead_id: 'lead-preview-001',
      activity_type: 'status_change',
      description: 'Status updated from "new" to "qualified" after preliminary requirements review.',
      created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
    },
  ] as StoredActivity[],
  notes: [
    {
      id: 'note-1',
      lead_id: 'lead-preview-001',
      note: 'Client confirms they have an existing PostgreSQL DB and want Next.js 15 for edge hydration.',
      created_by: 'Kelvyra Admin',
      created_at: new Date(Date.now() - 3600000 * 18).toISOString(),
    },
  ] as StoredNote[],
};

export function getMockLeads(): StoredLead[] {
  return [...memoryStore.leads];
}

export function addMockLead(lead: Omit<StoredLead, 'id' | 'created_at' | 'updated_at'>): StoredLead {
  const newLead: StoredLead = {
    ...lead,
    id: `lead-inbound-${Date.now()}`,
    created_at: new Date().toISOString(),
    updated_at: new Date().toISOString(),
  };

  memoryStore.leads.unshift(newLead);

  memoryStore.activities.unshift({
    id: `act-${Date.now()}`,
    lead_id: newLead.id,
    activity_type: 'created',
    description: `Inbound inquiry registered. Fit score: ${newLead.score}/100 (${newLead.priority.toUpperCase()}).`,
    created_at: new Date().toISOString(),
  });

  return newLead;
}

export function updateMockLeadStatus(id: string, newStatus: LeadStatus): boolean {
  const lead = memoryStore.leads.find(l => l.id === id);
  if (!lead) return false;

  const oldStatus = lead.status;
  lead.status = newStatus;
  lead.updated_at = new Date().toISOString();

  memoryStore.activities.unshift({
    id: `act-${Date.now()}`,
    lead_id: id,
    activity_type: 'status_change',
    description: `Lead status updated from "${oldStatus}" to "${newStatus}".`,
    created_at: new Date().toISOString(),
  });

  return true;
}

export function addMockLeadNote(leadId: string, noteText: string, author: string): StoredNote {
  const newNote: StoredNote = {
    id: `note-${Date.now()}`,
    lead_id: leadId,
    note: noteText,
    created_by: author,
    created_at: new Date().toISOString(),
  };

  memoryStore.notes.unshift(newNote);

  memoryStore.activities.unshift({
    id: `act-${Date.now()}`,
    lead_id: leadId,
    activity_type: 'note_added',
    description: `Internal note recorded by ${author}.`,
    created_at: new Date().toISOString(),
  });

  return newNote;
}

export function getMockActivities(leadId?: string): StoredActivity[] {
  if (leadId) {
    return memoryStore.activities.filter(a => a.lead_id === leadId);
  }
  return [...memoryStore.activities];
}

export function getMockNotes(leadId?: string): StoredNote[] {
  if (leadId) {
    return memoryStore.notes.filter(n => n.lead_id === leadId);
  }
  return [...memoryStore.notes];
}
