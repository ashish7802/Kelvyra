export const dynamic = 'force-dynamic';

import React from 'react';
import type { Metadata } from 'next';
import Link from 'next/link';
import { ArrowRight, BookOpen } from 'lucide-react';
import { createClient } from '@/lib/supabase/server';
import BlogCard from '@/components/BlogCard';

export const metadata: Metadata = {
  title: 'Insights — Web Engineering & B2B Lead Generation',
  description:
    'Technical briefs, conversion architecture guides, and B2B lead research strategies published by Kelvyra.',
  keywords: [
    'web development insights',
    'B2B lead generation guides',
    'Next.js architecture',
    'CRM data hygiene',
    'Kelvyra blog',
  ],
  alternates: {
    canonical: '/blog',
  },
  openGraph: {
    title: 'Insights — Web Engineering & B2B Lead Generation | Kelvyra',
    description:
      'Technical briefs and B2B growth guides written by Kelvyra engineers and data researchers.',
    url: '/blog',
    siteName: 'Kelvyra',
    type: 'website',
    images: [{ url: '/logo.png', width: 512, height: 512, alt: 'Kelvyra' }],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'Insights — Web Engineering & B2B Lead Generation | Kelvyra',
    description:
      'Technical briefs and B2B growth guides from Kelvyra.',
    images: ['/logo.png'],
  },
};

const fallbackPosts = [
  {
    id: 'b1',
    slug: 'nextjs-conversion-architecture-b2b',
    title: 'Architecting High-Converting B2B Websites with Next.js',
    excerpt:
      'How structured page hierarchy, sub-second rendering, and deterministic intake forms turn corporate websites into reliable inbound acquisition channels.',
    category: 'Web Engineering',
    reading_time_mins: 6,
    published_at: new Date().toISOString(),
  },
  {
    id: 'b2',
    slug: 'verified-b2b-data-hygiene-outbound',
    title: 'Why Verified B2B Data Matters More Than Outbound Volume',
    excerpt:
      'A practical breakdown of ICP filtering, multi-step email verification, and CRM-ready deduplication to protect sender reputation and improve reply rates.',
    category: 'Lead Generation',
    reading_time_mins: 7,
    published_at: new Date().toISOString(),
  },
];

export default async function BlogPage() {
  let posts = fallbackPosts;

  try {
    const supabase = await createClient();
    if (supabase) {
      const { data } = await supabase
        .from('blog')
        .select('*')
        .eq('published', true)
        .order('published_at', { ascending: false });

      if (data && data.length > 0) posts = data;
    }
  } catch (error) {
    console.warn('Supabase blog fetch failed, using fallback:', error);
  }

  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kelvyra.in').replace(/\/$/, '');
  const blogJsonLd = {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'CollectionPage',
        '@id': `${siteUrl}/blog#webpage`,
        url: `${siteUrl}/blog`,
        name: 'Kelvyra Insights — Web Engineering & B2B Lead Generation',
        isPartOf: { '@id': `${siteUrl}/#website` },
        mainEntity: {
          '@type': 'ItemList',
          itemListElement: posts.map((post, idx) => ({
            '@type': 'ListItem',
            position: idx + 1,
            name: post.title,
            url: `${siteUrl}/blog/${post.slug}`,
          })),
        },
      },
      {
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Home', item: siteUrl },
          { '@type': 'ListItem', position: 2, name: 'Insights', item: `${siteUrl}/blog` },
        ],
      },
    ],
  };

  return (
    <div className="min-h-screen bg-[#070B14]">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(blogJsonLd) }}
      />
      <section className="agency-hero pt-32 pb-20 md:pt-40 md:pb-24">
        <div className="site-container relative z-10">
          <div className="max-w-2xl">
            <span className="agency-eyebrow mb-5">
              <BookOpen className="w-3.5 h-3.5" />
              Agency Insights
            </span>
            <h1 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight leading-[1.08] mt-4 mb-4">
              Engineering &amp; Growth Briefs
            </h1>
            <p className="text-base sm:text-lg text-[#94A3B8] leading-relaxed">
              Practical analysis on custom web architecture, technical SEO, and verified B2B lead generation workflows published by the Kelvyra team.
            </p>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="site-container">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-20">
            {posts.map((post) => (
              <BlogCard key={post.id} post={post} />
            ))}
          </div>

          <div className="agency-cta-panel p-8 sm:p-12 flex flex-col md:flex-row items-center justify-between gap-6">
            <div>
              <h2 className="text-xl sm:text-2xl font-bold text-white mb-1.5">
                Want us to audit your website or B2B data pipeline?
              </h2>
              <p className="text-sm text-[#94A3B8]">
                Reach out with your domain or target ICP for a direct, no-fluff assessment.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              <span>Talk to Kelvyra</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
