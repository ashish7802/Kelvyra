import React from 'react';
import Link from 'next/link';
import { ArrowRight, CheckCircle2 } from 'lucide-react';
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
      className="card-studio flex flex-col justify-between group hover:border-[#06B6D4]/50"
    >
      <div>
        <div className="flex items-center justify-between mb-4">
          <span
            className={`text-xs font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded ${
              isLeadGen
                ? 'text-[#10B981] bg-[#10B981]/10'
                : 'text-[#06B6D4] bg-[#06B6D4]/10'
            }`}
          >
            {isLeadGen ? 'B2B Lead & Data' : 'Web Engineering'}
          </span>
          <span className="text-xs text-[#64748B]">Custom Scoped</span>
        </div>

        <h3 className="text-xl font-bold text-white mb-2 group-hover:text-[#06B6D4] transition-colors">
          {service.title}
        </h3>

        <p className="text-sm text-[#94A3B8] leading-relaxed mb-5">
          {service.description}
        </p>

        {/* Deliverables Checklist */}
        <div className="space-y-2 mb-6 pt-4 border-t border-[#1F2937]">
          <span className="text-xs font-semibold text-[#CBD5E1] uppercase tracking-wider block mb-2">
            Core Deliverables
          </span>
          {service.deliverables.map((item, idx) => (
            <div key={idx} className="flex items-start gap-2 text-xs text-[#94A3B8]">
              <CheckCircle2 className="w-3.5 h-3.5 text-[#10B981] shrink-0 mt-0.5" />
              <span>{item}</span>
            </div>
          ))}
        </div>

        {/* Target Business Fit */}
        <div className="bg-[#0B0F19] rounded-lg p-3 border border-[#1F2937] mb-6">
          <span className="text-[11px] font-semibold text-[#64748B] block mb-0.5 uppercase tracking-wider">
            Ideal For
          </span>
          <p className="text-xs text-[#E2E8F0]">{service.targetAudience}</p>
        </div>
      </div>

      <div className="pt-4 border-t border-[#1F2937]">
        <Link
          href={`/contact?service=${encodeURIComponent(contactServiceParam)}`}
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#06B6D4] hover:text-[#0EA5E9] group/link"
        >
          <span>Inquire about this service</span>
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </div>
  );
}
