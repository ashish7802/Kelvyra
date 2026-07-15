import React from 'react';
import Link from 'next/link';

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
        year: 'numeric'
      })
    : '';

  return (
    <article className="service-card reveal-on-scroll relative group flex flex-col justify-between h-[280px]">
      <div className="service-body">
        <div className="flex justify-between items-center mb-3">
          <span className="text-xs font-mono tracking-widest text-[#10b981] uppercase">{post.category}</span>
          <span className="text-xs text-gray-500 font-mono">{post.reading_time_mins} min read</span>
        </div>
        <h3 className="text-xl font-bold font-display text-white mb-2 group-hover:text-[#10b981] transition-colors line-clamp-2">
          <Link href={`/blog/${post.slug}`} className="hover:underline">
            {post.title}
          </Link>
        </h3>
        <p className="text-sm text-gray-400 line-clamp-3 mb-4">{post.excerpt}</p>
      </div>

      <div className="flex justify-between items-center mt-auto border-t border-white/5 pt-3">
        <span className="text-xs text-gray-500">{formattedDate}</span>
        <Link href={`/blog/${post.slug}`} className="service-cta text-xs font-semibold flex items-center gap-1">
          Read Article
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><line x1="5" y1="12" x2="19" y2="12"></line><polyline points="12 5 19 12 12 19"></polyline></svg>
        </Link>
      </div>
    </article>
  );
}
