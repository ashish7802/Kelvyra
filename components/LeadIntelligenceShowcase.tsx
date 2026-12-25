'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Download,
  FileSpreadsheet,
  Filter,
  ShieldCheck,
  X,
  XCircle,
  AlertCircle,
} from 'lucide-react';

type VerificationStatus = 'Verified' | 'Pending' | 'Unverified' | 'Invalid';

interface DemoProspect {
  id: string;
  companyName: string;
  website: string;
  city: string;
  industry:
    | 'IT Services & Consulting'
    | 'Manufacturing'
    | 'Marketing & Recruitment'
    | 'Professional Services';
  icpGroup: string;
  serviceFit: string;
  buyerRole: string;
  decisionMaker: string;
  email: string;
  phone: string;
  verification: VerificationStatus;
  fitScore: number;
}

// 100% synthetic demonstration records — NO real PII or internal sheet data
const DEMO_PROSPECTS: DemoProspect[] = [
  {
    id: 'demo-1',
    companyName: 'Northstar Cloud Systems',
    website: 'northstar-demo.example',
    city: 'Bengaluru',
    industry: 'IT Services & Consulting',
    icpGroup: 'B2B SaaS · 50–200',
    serviceFit: 'Web Modernization + Outbound',
    buyerRole: 'Founder & CEO',
    decisionMaker: 'R. S**** (Demo)',
    email: 'r.s***@northstar-demo.example',
    phone: '+91 98*** **412',
    verification: 'Verified',
    fitScore: 94,
  },
  {
    id: 'demo-2',
    companyName: 'Vanguard Precision Tools',
    website: 'vanguard-mfg.example',
    city: 'Pune',
    industry: 'Manufacturing',
    icpGroup: 'Industrial · 100–500',
    serviceFit: 'Export Lead Research',
    buyerRole: 'VP Sales',
    decisionMaker: 'A. K**** (Demo)',
    email: 'a.k***@vanguard-mfg.example',
    phone: '+91 97*** **805',
    verification: 'Verified',
    fitScore: 89,
  },
  {
    id: 'demo-3',
    companyName: 'SignalBridge Talent Partners',
    website: 'signalbridge.example',
    city: 'Mumbai',
    industry: 'Marketing & Recruitment',
    icpGroup: 'Agency · 20–75',
    serviceFit: 'Verified Prospect Lists',
    buyerRole: 'Managing Partner',
    decisionMaker: 'N. M**** (Demo)',
    email: 'n.m***@signalbridge.example',
    phone: '+91 99*** **219',
    verification: 'Pending',
    fitScore: 81,
  },
  {
    id: 'demo-4',
    companyName: 'Meridian Advisory Group',
    website: 'meridian-advisory.example',
    city: 'Gurugram',
    industry: 'Professional Services',
    icpGroup: 'Consulting · 25–150',
    serviceFit: 'CRM Hygiene & Enrichment',
    buyerRole: 'Director of Growth',
    decisionMaker: 'P. V**** (Demo)',
    email: 'p.v***@meridian-advisory.example',
    phone: '+91 96*** **630',
    verification: 'Verified',
    fitScore: 91,
  },
  {
    id: 'demo-5',
    companyName: 'Gridline Systems India',
    website: 'gridline-it.example',
    city: 'Hyderabad',
    industry: 'IT Services & Consulting',
    icpGroup: 'Managed IT · 30–120',
    serviceFit: 'Custom ICP Research',
    buyerRole: 'Head of Partnerships',
    decisionMaker: 'S. R**** (Demo)',
    email: 's.r***@gridline-it.example',
    phone: '+91 95*** **144',
    verification: 'Unverified',
    fitScore: 68,
  },
  {
    id: 'demo-6',
    companyName: 'Apex Fabrication Works',
    website: 'apexfab.example',
    city: 'Ahmedabad',
    industry: 'Manufacturing',
    icpGroup: 'OEM · 75–300',
    serviceFit: 'B2B Data Cleaning',
    buyerRole: 'Operations Head',
    decisionMaker: 'K. P**** (Demo)',
    email: 'old-alias@apexfab.example',
    phone: 'Unavailable',
    verification: 'Invalid',
    fitScore: 42,
  },
];

const INDUSTRIES = [
  'All Industries',
  'IT Services & Consulting',
  'Manufacturing',
  'Marketing & Recruitment',
  'Professional Services',
] as const;

const VERIFICATION_STYLES: Record<
  VerificationStatus,
  { cls: string; icon: React.ComponentType<{ className?: string }> }
> = {
  Verified: {
    cls: 'bg-emerald-500/15 text-emerald-300 border-emerald-500/30',
    icon: CheckCircle2,
  },
  Pending: {
    cls: 'bg-amber-500/15 text-amber-300 border-amber-500/30',
    icon: Clock,
  },
  Unverified: {
    cls: 'bg-sky-500/15 text-sky-300 border-sky-500/30',
    icon: AlertCircle,
  },
  Invalid: {
    cls: 'bg-rose-500/15 text-rose-300 border-rose-500/30',
    icon: XCircle,
  },
};

export default function LeadIntelligenceShowcase() {
  const [industry, setIndustry] = useState<string>('All Industries');
  const [statusFilter, setStatusFilter] = useState<string>('All');
  const [selected, setSelected] = useState<DemoProspect | null>(null);

  const filtered = DEMO_PROSPECTS.filter(
    (p) =>
      (industry === 'All Industries' || p.industry === industry) &&
      (statusFilter === 'All' || p.verification === statusFilter)
  );

  const downloadSampleCsv = () => {
    const headers = [
      'Company Name',
      'Website',
      'City',
      'Industry',
      'ICP Group',
      'Service Fit',
      'Buyer Role',
      'Decision Maker (Masked Demo)',
      'Business Email (Masked Demo)',
      'Phone Number (Masked Demo)',
      'Verification Status (Demo)',
      'ICP Fit Score (Illustrative)',
    ];
    const rows = DEMO_PROSPECTS.map((p) =>
      [
        p.companyName,
        p.website,
        p.city,
        p.industry,
        p.icpGroup,
        p.serviceFit,
        p.buyerRole,
        p.decisionMaker,
        p.email,
        p.phone,
        p.verification,
        `${p.fitScore}/100`,
      ]
        .map((v) => `"${String(v).replace(/"/g, '""')}"`)
        .join(',')
    );
    const csv = [headers.join(','), ...rows].join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'kelvyra-synthetic-demo-prospect-schema.csv';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-8">
      {/* Header & Privacy Banner */}
      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
        <div className="max-w-2xl">
          <span className="agency-eyebrow agency-eyebrow-emerald mb-4">
            Interactive Product Demo &middot; Synthetic Data
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mt-3 mb-3 tracking-tight">
            Find the Right Decision Makers. Build a Better Pipeline.
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed">
            Research-driven B2B prospect lists, decision-maker intelligence and CRM-ready data built around your Ideal Customer Profile.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 shrink-0">
          <Link
            href="/contact?service=B2B%20Lead%20Generation"
            className="btn-primary text-xs sm:text-sm py-2.5 px-5"
          >
            <span>Request a Sample Lead Report</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
          <Link
            href="/start-a-project"
            className="btn-secondary text-xs sm:text-sm py-2.5 px-5"
          >
            <span>Discuss Your ICP</span>
          </Link>
        </div>
      </div>

      {/* Explicit Synthetic Demo Disclosure */}
      <div className="rounded-xl bg-[#0B1120] border border-white/[0.08] px-4 py-3 flex items-start gap-2.5 text-xs text-[#94A3B8]">
        <ShieldCheck className="w-4 h-4 text-[#10B981] shrink-0 mt-0.5" />
        <span>
          <strong className="text-white">Privacy &amp; Demo Notice:</strong> All rows below are synthetic demonstration records illustrating Kelvyra&apos;s research schema, ICP segmentation, and verification statuses. Real client contact data is never exposed publicly.
        </span>
      </div>

      {/* Dashboard Shell */}
      <div className="rounded-2xl border border-white/[0.1] bg-[#0B1120] overflow-hidden shadow-2xl">
        {/* Top Filter Bar */}
        <div className="bg-[#05080F] border-b border-white/[0.07] px-4 sm:px-6 py-4 flex flex-col xl:flex-row xl:items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-1.5">
            <span className="inline-flex items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-[#64748B] mr-1.5">
              <Filter className="w-3 h-3" />
              ICP Segment:
            </span>
            {INDUSTRIES.map((ind) => (
              <button
                key={ind}
                type="button"
                onClick={() => setIndustry(ind)}
                className={`px-2.5 py-1 rounded-full text-[11px] font-medium border transition-colors cursor-pointer ${
                  industry === ind
                    ? 'bg-[#10B981]/15 text-[#34D399] border-[#10B981]/40'
                    : 'bg-white/[0.03] text-[#94A3B8] border-white/[0.08] hover:text-white'
                }`}
              >
                {ind}
              </button>
            ))}
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <select
              aria-label="Filter by verification status"
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="form-input-custom py-1.5 px-3 text-xs w-36"
            >
              <option value="All">All Statuses</option>
              <option value="Verified">Verified</option>
              <option value="Pending">Pending</option>
              <option value="Unverified">Unverified</option>
              <option value="Invalid">Invalid</option>
            </select>

            <button
              type="button"
              onClick={downloadSampleCsv}
              className="btn-secondary text-xs py-1.5 px-3"
            >
              <Download className="w-3.5 h-3.5 text-[#34D399]" />
              <span>Demo CSV</span>
            </button>
          </div>
        </div>

        {/* Prospect Database Table */}
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs min-w-[980px]">
            <thead className="bg-[#070B14] border-b border-white/[0.07] text-[10px] font-mono uppercase tracking-wider text-[#64748B]">
              <tr>
                <th className="px-4 py-3">Company &amp; Website</th>
                <th className="px-4 py-3">City / Industry</th>
                <th className="px-4 py-3">ICP Group / Service Fit</th>
                <th className="px-4 py-3">Decision Maker</th>
                <th className="px-4 py-3">Business Email</th>
                <th className="px-4 py-3">Phone</th>
                <th className="px-4 py-3">Verification</th>
                <th className="px-4 py-3 text-right">Fit Score</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {filtered.map((row) => {
                const st = VERIFICATION_STYLES[row.verification];
                const StIcon = st.icon;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelected(row)}
                    className="hover:bg-white/[0.03] cursor-pointer transition-colors"
                  >
                    <td className="px-4 py-3.5">
                      <p className="font-semibold text-white">{row.companyName}</p>
                      <p className="text-[11px] font-mono text-[#64748B]">{row.website}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-[#E2E8F0]">{row.city}</p>
                      <p className="text-[11px] text-[#94A3B8]">{row.industry}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-[#CBD5E1]">{row.icpGroup}</p>
                      <p className="text-[11px] text-[#22D3EE]">{row.serviceFit}</p>
                    </td>
                    <td className="px-4 py-3.5">
                      <p className="text-white font-medium">{row.decisionMaker}</p>
                      <p className="text-[11px] text-[#94A3B8]">{row.buyerRole}</p>
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-[#CBD5E1]">
                      {row.email}
                    </td>
                    <td className="px-4 py-3.5 font-mono text-[11px] text-[#94A3B8] whitespace-nowrap">
                      {row.phone}
                    </td>
                    <td className="px-4 py-3.5">
                      <span
                        className={`inline-flex items-center gap-1 text-[10px] font-mono uppercase px-2 py-0.5 rounded-full border ${st.cls}`}
                      >
                        <StIcon className="w-3 h-3" />
                        {row.verification}
                      </span>
                    </td>
                    <td className="px-4 py-3.5 text-right">
                      <div className="inline-flex flex-col items-end gap-1">
                        <span className="font-mono font-bold text-white">{row.fitScore}/100</span>
                        <div className="w-16 h-1.5 rounded-full bg-white/[0.08] overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              row.fitScore >= 85
                                ? 'bg-[#10B981]'
                                : row.fitScore >= 65
                                ? 'bg-[#06B6D4]'
                                : 'bg-rose-400'
                            }`}
                            style={{ width: `${row.fitScore}%` }}
                          />
                        </div>
                      </div>
                    </td>
                  </tr>
                );
              })}
              {filtered.length === 0 && (
                <tr>
                  <td colSpan={8} className="px-4 py-10 text-center text-[#64748B]">
                    No synthetic demo rows match the selected filters.
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>

        {/* Footer Export & Schema Strip */}
        <div className="bg-[#05080F] border-t border-white/[0.07] px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3 text-[11px] text-[#94A3B8]">
          <div className="flex flex-wrap items-center gap-3">
            <span className="inline-flex items-center gap-1.5 font-mono text-[#CBD5E1]">
              <FileSpreadsheet className="w-3.5 h-3.5 text-[#34D399]" />
              Export Formats: CSV &middot; Excel (.xlsx) &middot; Google Sheets
            </span>
          </div>
          <span className="font-mono text-[#64748B]">
            Click any row to inspect contact intelligence
          </span>
        </div>
      </div>

      {/* Clean CRM & Research Deliverable Previews (No Ugly Redaction Boxes!) */}
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <span className="text-[11px] font-mono uppercase tracking-widest text-[#34D399] block">
              Visual Deliverables &middot; Demo Format
            </span>
            <h3 className="text-xl font-bold text-white mt-0.5">
              CRM Pipeline &amp; Verified Lead Sheet Previews
            </h3>
          </div>
          <span className="text-[11px] font-mono text-[#64748B]">
            Clean illustrative workspace &amp; sheet layout
          </span>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Sleek Dark CRM Dashboard Visual */}
          <figure className="card-studio p-0 overflow-hidden">
            <div className="bg-[#05080F] border-b border-white/[0.07] px-4 py-2.5 flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#CBD5E1]">CRM Company Intelligence View</span>
              <span className="text-[#22D3EE]">ICP Matching</span>
            </div>
            <div className="relative w-full aspect-[16/10] bg-[#070B14]">
              <Image
                src="/assets/portfolio/crm-companies-demo.jpg"
                alt="Dark CRM companies dashboard preview showing ICP fit indicators, domains, owners, and search filters"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover object-left-top"
              />
            </div>
            <figcaption className="px-4 py-3 text-xs text-[#94A3B8] border-t border-white/[0.07]">
              Reference UI illustrating how enriched company records, domain verification, and ICP fit indicators organize inside a modern CRM.
            </figcaption>
          </figure>

          {/* Crisp Google Sheets Deliverable Mockup (Synthetic, 100% Readable!) */}
          <figure className="card-studio p-0 overflow-hidden flex flex-col justify-between">
            <div className="bg-[#05080F] border-b border-white/[0.07] px-4 py-2.5 flex items-center justify-between text-[11px] font-mono">
              <span className="text-[#CBD5E1]">Verified Lead Sheet Format (Synthetic Sample)</span>
              <span className="text-[#34D399]">CSV / Sheets</span>
            </div>
            <div className="p-4 sm:p-5 bg-[#0A101D] flex-1 overflow-x-auto">
              <table className="w-full text-[11px] min-w-[460px] border-collapse">
                <thead>
                  <tr className="bg-[#1E293B]/80 text-[#CBD5E1] font-mono text-left">
                    <th className="px-2.5 py-2 border border-white/[0.08]">Company</th>
                    <th className="px-2.5 py-2 border border-white/[0.08]">ICP Segment</th>
                    <th className="px-2.5 py-2 border border-white/[0.08]">Buyer Role</th>
                    <th className="px-2.5 py-2 border border-white/[0.08]">Email Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/[0.06]">
                  {[
                    ['Northstar Cloud (Demo)', 'IT Services', 'Founder & CEO', 'Verified'],
                    ['Vanguard Tools (Demo)', 'Manufacturing', 'VP Sales', 'Verified'],
                    ['SignalBridge (Demo)', 'Recruitment', 'Managing Partner', 'Verified'],
                    ['Meridian Advisory (Demo)', 'Consulting', 'Director Growth', 'Pending'],
                    ['Gridline IT (Demo)', 'Managed IT', 'Head of Ops', 'Verified'],
                  ].map(([co, seg, role, st]) => (
                    <tr key={co} className="bg-white/[0.02]">
                      <td className="px-2.5 py-2.5 border border-white/[0.06] font-medium text-white">{co}</td>
                      <td className="px-2.5 py-2.5 border border-white/[0.06]">
                        <span className="px-2 py-0.5 rounded-full bg-cyan-500/15 text-cyan-300 text-[10px]">
                          {seg}
                        </span>
                      </td>
                      <td className="px-2.5 py-2.5 border border-white/[0.06] text-[#CBD5E1]">{role}</td>
                      <td className="px-2.5 py-2.5 border border-white/[0.06]">
                        <span
                          className={`px-2 py-0.5 rounded-full text-[10px] font-mono ${
                            st === 'Verified'
                              ? 'bg-emerald-500/15 text-emerald-300'
                              : 'bg-amber-500/15 text-amber-300'
                          }`}
                        >
                          {st}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <figcaption className="px-4 py-3 text-xs text-[#94A3B8] border-t border-white/[0.07]">
              Clean, readable spreadsheet schema with dropdown ICP tags, buyer roles, and email verification status—delivered ready for CRM import.
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Selected Contact Intelligence Drawer/Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-[80] bg-black/75 backdrop-blur-sm flex items-center justify-center p-4"
          onClick={(e) => {
            if (e.target === e.currentTarget) setSelected(null);
          }}
        >
          <div className="bg-[#0B1120] border border-white/[0.12] rounded-2xl w-full max-w-lg p-6 space-y-4 shadow-2xl">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-white/[0.08]">
              <div>
                <span className="text-[10px] font-mono uppercase tracking-widest text-[#34D399]">
                  Synthetic Contact Intelligence Preview
                </span>
                <h3 className="text-lg font-bold text-white mt-0.5">{selected.companyName}</h3>
                <p className="text-xs font-mono text-[#64748B]">{selected.website}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelected(null)}
                aria-label="Close preview"
                className="text-[#94A3B8] hover:text-white cursor-pointer"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="grid grid-cols-2 gap-3 text-xs">
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3">
                <span className="text-[10px] font-mono uppercase text-[#64748B] block">Decision Maker</span>
                <span className="text-white font-semibold">{selected.decisionMaker}</span>
              </div>
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3">
                <span className="text-[10px] font-mono uppercase text-[#64748B] block">Buyer Role</span>
                <span className="text-white font-semibold">{selected.buyerRole}</span>
              </div>
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3">
                <span className="text-[10px] font-mono uppercase text-[#64748B] block">Masked Email</span>
                <span className="font-mono text-[#CBD5E1]">{selected.email}</span>
              </div>
              <div className="bg-[#070B14] border border-white/[0.06] rounded-xl p-3">
                <span className="text-[10px] font-mono uppercase text-[#64748B] block">Masked Phone</span>
                <span className="font-mono text-[#CBD5E1]">{selected.phone}</span>
              </div>
            </div>
            <div className="flex items-center justify-between text-xs pt-2">
              <span className="text-[#94A3B8]">
                Illustrative ICP Fit: <strong className="text-white font-mono">{selected.fitScore}/100</strong>
              </span>
              <Link
                href="/contact?service=B2B%20Lead%20Generation"
                className="btn-primary text-xs py-2 px-4"
              >
                Request Custom Report
              </Link>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
