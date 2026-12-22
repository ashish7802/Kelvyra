import React from 'react';
import Link from 'next/link';
import { ArrowRight, ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { ServiceItem } from '@/lib/config/site';

interface ServiceCardProps {
  service: ServiceItem;
}

export default function ServiceCard({ service }: ServiceCardProps) {
  const isLeadGen = service.pillar === 'lead-generation';
  const contactServiceParam = isLeadGen ? 'B2B Lead Generation' : 'Web Development';

  return (
    <div
      id={service.id}
      className={`card-studio relative flex flex-col justify-between overflow-hidden group ${
        isLeadGen ? 'hover:border-[#10B981]/40' : 'hover:border-[#06B6D4]/45'
      }`}
    >
      {/* Top hairline accent bar */}
      <div
        className={`absolute inset-x-0 top-0 h-[2px] opacity-60 group-hover:opacity-100 transition-opacity ${
          isLeadGen
            ? 'bg-gradient-to-r from-transparent via-[#10B981] to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent'
        }`}
      />

      <div>
        <div className="flex items-center justify-between gap-2 mb-5">
          <span
            className={`inline-flex items-center gap-1.5 text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
              isLeadGen
                ? 'text-[#34D399] bg-[#10B981]/10 border-[#10B981]/25'
                : 'text-[#22D3EE] bg-[#06B6D4]/10 border-[#06B6D4]/25'
            }`}
          >
            <span
              className={`w-1.5 h-1.5 rounded-full ${
                isLeadGen ? 'bg-[#10B981]' : 'bg-[#06B6D4]'
              }`}
            />
            {isLeadGen ? 'Lead & Data' : 'Web Engineering'}
          </span>
          <span className="text-[11px] font-mono text-[#64748B]">Custom Scope</span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2.5 tracking-tight group-hover:text-[#F8FAFC]">
          <Link href={`/services/${service.slug}`} className="hover:underline underline-offset-4">
            {service.title}
          </Link>
        </h3>

        <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">
          {service.description}
        </p>

        {/* Deliverables Checklist */}
        <div className="space-y-2.5 mb-6 pt-5 border-t border-white/[0.06]">
          <span className="text-[11px] font-mono font-semibold text-[#CBD5E1] uppercase tracking-wider block mb-2.5">
            Deliverables
          </span>
          {service.deliverables.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2.5 text-xs text-[#CBD5E1]/90 leading-relaxed">
              <CheckCircle2
                className={`w-3.5 h-3.5 shrink-0 mt-0.5 ${
                  isLeadGen ? 'text-[#10B981]' : 'text-[#06B6D4]'
                }`}
              />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Target Business Fit */}
        <div className="bg-[#070B14]/80 rounded-xl p-3.5 border border-white/[0.06] mb-6">
          <span className="text-[10px] font-mono font-semibold text-[#64748B] block mb-1 uppercase tracking-widest">
            Built For
          </span>
          <p className="text-xs text-[#E2E8F0] leading-relaxed">{service.targetAudience}</p>
        </div>
      </div>

      <div className="pt-4 border-t border-white/[0.06] flex items-center justify-between gap-3">
        <Link
          href={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
          className={`inline-flex items-center gap-1.5 text-sm font-semibold group/link ${
            isLeadGen
              ? 'text-[#34D399] hover:text-[#6EE7B7]'
              : 'text-[#22D3EE] hover:text-[#67E8F9]'
          }`}
        >
          <span>Request Scope</span>
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </Link>

        <Link
          href={`/services/${service.slug}`}
          className="inline-flex items-center gap-1 text-xs font-medium text-[#94A3B8] hover:text-white transition-colors"
        >
          <span>Details</span>
          <ArrowUpRight className="w-3.5 h-3.5" />
        </Link>
      </div>
    </div>
  );
}
