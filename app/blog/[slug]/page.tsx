export const dynamic = 'force-dynamic';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import ReactMarkdown from 'react-markdown';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config/site';
import { FALLBACK_BLOG_POSTS } from '@/lib/content/blog-posts';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kelvyra.in').replace(/\/$/, '');

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

async function getBlogPostBySlug(slug: string) {
  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from('blog')
        .select('*')
        .eq('slug', slug)
        .maybeSingle();

      if (data) return data;
    }
  } catch (error) {
    console.warn(`Supabase blog fetch for "${slug}" failed. Falling back to local data:`, error);
  }

  return FALLBACK_BLOG_POSTS.find((p) => p.slug === slug) || null;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: 'Post Not Found' };

  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;

  return {
    title: post.title,
    description: post.excerpt,
    alternates: {
      canonical: `/blog/${post.slug}`,
    },
    openGraph: {
      title: `${post.title} | Kelvyra`,
      description: post.excerpt,
      url: canonicalUrl,
      siteName: 'Kelvyra',
      type: 'article',
      publishedTime: post.published_at,
      modifiedTime: post.updated_at || post.published_at,
      images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
    },
    twitter: {
      card: 'summary_large_image',
      title: `${post.title} | Kelvyra`,
      description: post.excerpt,
      images: ['/logo.png'],
    },
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const canonicalUrl = `${siteUrl}/blog/${post.slug}`;
  const formattedDate = post.published_at
    ? new Date(post.published_at).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric',
      })
    : '';

  const articleJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Article',
        '@id': `${canonicalUrl}#article`,
        headline: post.title,
        description: post.excerpt,
        url: canonicalUrl,
        mainEntityOfPage: {
          '@type': 'WebPage',
          '@id': canonicalUrl,
        },
        datePublished: post.published_at,
        dateModified: post.updated_at || post.published_at,
        author: {
          '@type': 'Organization',
          name: SITE_CONFIG.name,
          url: siteUrl,
        },
        publisher: {
          '@type': 'Organization',
          '@id': `${siteUrl}/#organization`,
          name: SITE_CONFIG.name,
          logo: {
            '@type': 'ImageObject',
            url: `${siteUrl}/logo.png`,
          },
        },
        image: `${siteUrl}/logo.png`,
        articleSection: post.category,
        inLanguage: 'en-US',
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${siteUrl}/blog` },
          { '@type': 'ListItem', position: 3, name: post.title, item: canonicalUrl },
        ],
      },
    ],
  };

  return (
    <section className="pt-32 pb-20 min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleJsonLd) }}
      />
      <article className="site-container max-w-3xl">
        <div className="mb-8">
          <Link
            href="/blog"
            className="text-[#38BDF8] hover:underline text-sm font-mono inline-flex items-center gap-1 mb-6"
          >
            ← Back to insights index
          </Link>
          <div className="flex flex-wrap items-center gap-4 text-xs font-mono text-[#94A3B8] mb-3">
            <span className="text-[#10b981] uppercase font-bold">{post.category}</span>
            <span>•</span>
            <time dateTime={post.published_at}>{formattedDate}</time>
            <span>•</span>
            <span>{post.reading_time_mins} min read</span>
          </div>
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-extrabold text-white tracking-tight leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-[#94A3B8] text-base leading-relaxed italic border-l border-[#06B6D4]/50 pl-4 py-1">
            {post.excerpt}
          </p>
        </div>

        {/* Markdown Render Body */}
        <div className="prose prose-invert prose-cyan max-w-none text-[#CBD5E1] space-y-6 text-sm sm:text-base leading-relaxed border-t border-white/10 pt-8">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>
    </section>
  );
}
