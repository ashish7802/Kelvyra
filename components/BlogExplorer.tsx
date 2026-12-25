'use client';

import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import { ArrowRight, Clock, Search, User } from 'lucide-react';
import BlogCard from '@/components/BlogCard';

interface ExplorerPost {
  id: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  reading_time_mins: number;
  published_at: string;
  author?: string;
  featured?: boolean;
}

export default function BlogExplorer({ posts }: { posts: ExplorerPost[] }) {
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [query, setQuery] = useState<string>('');

  const categories = useMemo(() => {
    const unique = Array.from(new Set(posts.map((p) => p.category)));
    return ['All', ...unique];
  }, [posts]);

  const featuredPost = useMemo(
    () => posts.find((p) => p.featured) || posts[0] || null,
    [posts]
  );

  const filteredPosts = useMemo(() => {
    const q = query.trim().toLowerCase();
    return posts.filter((post) => {
      const matchesCategory =
        selectedCategory === 'All' || post.category === selectedCategory;
      const matchesQuery =
        q === '' ||
        post.title.toLowerCase().includes(q) ||
        post.excerpt.toLowerCase().includes(q) ||
        post.category.toLowerCase().includes(q);
      return matchesCategory && matchesQuery;
    });
  }, [posts, selectedCategory, query]);

  const showFeatured =
    selectedCategory === 'All' && query.trim() === '' && featuredPost !== null;

  const gridPosts = showFeatured
    ? filteredPosts.filter((p) => p.slug !== featuredPost.slug)
    : filteredPosts;

  return (
    <div className="space-y-12 mb-20">
      {/* Featured Article */}
      {showFeatured && featuredPost && (
        <article className="card-studio p-7 sm:p-10 border-[#06B6D4]/25">
          <div className="flex flex-wrap items-center gap-3 text-xs font-mono mb-4">
            <span className="px-2.5 py-1 rounded-full bg-[#06B6D4]/15 border border-[#06B6D4]/30 text-[#22D3EE] uppercase font-semibold">
              Featured Article
            </span>
            <span className="text-[#34D399] uppercase font-semibold">
              {featuredPost.category}
            </span>
            <span className="text-[#94A3B8] inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {featuredPost.reading_time_mins} min read
            </span>
            {featuredPost.author && (
              <span className="text-[#94A3B8] inline-flex items-center gap-1">
                <User className="w-3.5 h-3.5" />
                {featuredPost.author}
              </span>
            )}
          </div>
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mb-3">
            <Link
              href={`/blog/${featuredPost.slug}`}
              className="hover:text-[#22D3EE] transition-colors"
            >
              {featuredPost.title}
            </Link>
          </h2>
          <p className="text-sm sm:text-base text-[#94A3B8] leading-relaxed max-w-3xl mb-6">
            {featuredPost.excerpt}
          </p>
          <Link
            href={`/blog/${featuredPost.slug}`}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#22D3EE] hover:text-white transition-colors"
          >
            <span>Read full guide</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </article>
      )}

      {/* Search & Category Filter */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/[0.08]">
        <div
          className="flex flex-wrap items-center gap-2"
          role="group"
          aria-label="Filter articles by category"
        >
          {categories.map((cat) => {
            const active = selectedCategory === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                  active
                    ? 'bg-[#06B6D4] text-[#070B14] font-semibold'
                    : 'bg-white/[0.04] border border-white/[0.1] text-[#CBD5E1] hover:border-[#06B6D4]/40'
                }`}
              >
                {cat}
              </button>
            );
          })}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[#94A3B8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search articles..."
            aria-label="Search blog articles"
            className="w-full pl-10 pr-4 py-2 rounded-full bg-[#0B1120] border border-white/[0.1] text-sm text-white placeholder:text-[#94A3B8] focus:outline-none focus-visible:ring-2 focus-visible:ring-[#06B6D4]"
          />
        </div>
      </div>

      {/* Results Grid */}
      {gridPosts.length > 0 ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {gridPosts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      ) : (
        <div className="card-studio text-center py-12">
          <p className="text-sm text-[#94A3B8]">
            No articles match your current filter. Try clearing the search or selecting &ldquo;All&rdquo;.
          </p>
        </div>
      )}
    </div>
  );
}
