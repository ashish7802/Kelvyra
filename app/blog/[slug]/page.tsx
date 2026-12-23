export const dynamic = 'force-dynamic';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import ReactMarkdown from 'react-markdown';
import type { Metadata } from 'next';
import { SITE_CONFIG } from '@/lib/config/site';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kelvyra.in').replace(/\/$/, '');

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const fallbackPosts = [
  {
    slug: 'nextjs-conversion-architecture-b2b',
    title: 'Architecting High-Converting B2B Websites with Next.js',
    excerpt:
      'How structured page hierarchy, sub-second rendering, and deterministic intake forms turn corporate websites into reliable inbound acquisition channels.',
    content: `**Short Answer:** A high-converting B2B website pairs a fast Next.js (App Router) frontend with clear single-topic service pages, semantic HTML, structured JSON-LD schema, and a qualified multi-step intake form that captures intent instead of generic contact requests.

## Why Traditional B2B Websites Underperform

Most corporate websites fail to convert inbound traffic for three structural reasons: bloated third-party scripts that slow mobile rendering, vague value propositions that force buyers to guess what you deliver, and unstructured contact forms that treat every inquiry the same.

## 1. Semantic Architecture & Fast Rendering

Using Next.js Server Components keeps JavaScript payloads small and lets search engines and AI answer engines parse full HTML immediately on the first request.

- **Dedicated Pillar & Service Pages:** Separate each core offering into its own indexable URL with clear problem, solution, and deliverable sections.
- **Machine-Readable Schema:** Pair \`Organization\`, \`ProfessionalService\`, \`FAQPage\`, and \`BreadcrumbList\` JSON-LD so Google, ChatGPT, Claude, and Perplexity extract accurate facts.
- **Clean Accessibility & Hierarchy:** One clear \`<h1>\` per page, logical \`<h2>\`/\`<h3>\` nesting, and high-contrast typography across mobile and desktop viewports.

## 2. Deterministic Lead Qualification

Replace open-ended "Message" boxes with a structured intake flow validated with Zod schemas on the server:

\`\`\`typescript
import { z } from 'zod';

const ProjectInquirySchema = z.object({
  email: z.string().email(),
  serviceInterests: z.array(z.string()).min(1),
  timeline: z.string(),
  projectDescription: z.string().min(20),
});
\`\`\`

Routing submissions through server-side validation, deterministic lead scoring, and Row-Level Security (RLS) in PostgreSQL protects both data integrity and sales response speed.

## 3. Core Web Vitals & Security Baseline

Performance and trust compound conversions. Ship compressed AVIF/WebP images, strict HTTP security headers (\`Strict-Transport-Security\`, \`X-Frame-Options\`, \`X-Content-Type-Options\`, \`Content-Security-Policy\`), and zero unnecessary runtime trackers.`,
    category: 'Web Engineering',
    reading_time_mins: 6,
    published_at: '2026-12-01T09:00:00.000Z',
    updated_at: '2026-12-23T09:00:00.000Z',
  },
  {
    slug: 'verified-b2b-data-hygiene-outbound',
    title: 'Why Verified B2B Data Matters More Than Outbound Volume',
    excerpt:
      'A practical breakdown of ICP filtering, multi-step email verification, and CRM-ready deduplication to protect sender reputation and improve reply rates.',
    content: `**Short Answer:** Sending fewer emails to manually researched, syntax/MX/SMTP-verified decision-makers protects domain reputation, reduces bounce rates, and consistently outperforms bulk unverified lists from generic scraping tools.

## The Hidden Cost of Dirty Lead Lists

Generic bulk databases routinely contain outdated job titles, catch-all or deactivated inboxes, duplicate company domains, and irrelevant contacts. Every hard bounce erodes sender reputation, pushing future outbound campaigns—and even legitimate client emails—into spam folders.

## 1. Start With a Strict Ideal Customer Profile (ICP)

Before sourcing a single contact, lock down clear inclusion and exclusion criteria:

- **Company Attributes:** Target industry vertical, employee headcount range, headquarters or target geography, and digital presence signals.
- **Decision-Maker Roles:** Specific buying titles such as Founder, CEO, VP, Director, or Head of Department—not generic \`info@\` aliases.
- **Output Schema:** Exact column headers formatted for HubSpot, Salesforce, Pipedrive, or Airtable imports.

## 2. Multi-Step Email & Record Verification

Every prospect record should pass a structured QA pipeline before delivery:

1. **Syntax & Domain Validation:** Confirm valid email formatting and active DNS records.
2. **MX & SMTP Deliverability Checks:** Verify mail server responsiveness without triggering spam traps.
3. **Active Role Matching:** Cross-check LinkedIn profiles and company websites to confirm the contact still holds the target role.
4. **Deduplication & Normalization:** Merge duplicate rows, standardize capitalization, clean phone formats, and align country/state fields.

## 3. CRM-Ready Delivery Beats Raw Exports

A clean spreadsheet delivered in CSV, XLSX, or Google Sheets with consistent columns eliminates hours of manual sales-ops cleanup and lets outbound teams launch personalized sequences immediately.`,
    category: 'Lead Generation',
    reading_time_mins: 7,
    published_at: '2026-12-05T09:00:00.000Z',
    updated_at: '2026-12-23T09:00:00.000Z',
  },
];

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

  return fallbackPosts.find((p) => p.slug === slug) || null;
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
