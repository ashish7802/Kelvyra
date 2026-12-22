import React from 'react';
import Link from 'next/link';
import { ArrowRight, Clock } from 'lucide-react';

interface BlogCardProps {
  post: {
    id: string;
    slug: string;
    title: string;
    excerpt: string;
    category: string;
    reading_time_mins: number;
    published_at?: string;
  };
}

export default function BlogCard({ post }: BlogCardProps) {
  const formattedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-US', {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  const isLeadGen = post.category.toLowerCase().includes('lead');

  return (
    <article className="card-studio relative flex flex-col justify-between group overflow-hidden">
      <div
        className={`absolute inset-x-0 top-0 h-[2px] opacity-55 group-hover:opacity-100 transition-opacity ${
          isLeadGen
            ? 'bg-gradient-to-r from-transparent via-[#10B981] to-transparent'
            : 'bg-gradient-to-r from-transparent via-[#06B6D4] to-transparent'
        }`}
      />

      <div>
        <div className="flex flex-wrap items-center justify-between gap-2 mb-5">
          <span
            className={`text-[11px] font-mono font-semibold uppercase tracking-wider px-2.5 py-1 rounded-full border ${
              isLeadGen
                ? 'text-[#34D399] bg-[#10B981]/10 border-[#10B981]/25'
                : 'text-[#22D3EE] bg-[#06B6D4]/10 border-[#06B6D4]/25'
            }`}
          >
            {post.category}
          </span>
          <span className="inline-flex items-center gap-1.5 text-xs text-[#64748B] font-mono">
            <Clock className="w-3.5 h-3.5" />
            {post.reading_time_mins} min read
          </span>
        </div>

        <h2 className="text-xl sm:text-2xl font-bold text-white mb-3 tracking-tight leading-snug group-hover:text-[#22D3EE] transition-colors">
          <Link href={`/blog/${post.slug}`}>{post.title}</Link>
        </h2>

        <p className="text-sm text-[#94A3B8] leading-relaxed mb-6">{post.excerpt}</p>
      </div>

      <div className="flex items-center justify-between pt-4 border-t border-white/[0.07]">
        <span className="text-xs font-mono text-[#64748B]">{formattedDate}</span>
        <Link
          href={`/blog/${post.slug}`}
          className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#22D3EE] hover:text-[#67E8F9] group/link"
        >
          <span>Read Brief</span>
          <ArrowRight className="w-4 h-4 group-hover/link:translate-x-1 transition-transform" />
        </Link>
      </div>
    </article>
  );
}
