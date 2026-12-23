export const dynamic = 'force-dynamic';

import { MetadataRoute } from 'next';
import { SITE_CONFIG } from '@/lib/config/site';
import { FALLBACK_BLOG_POSTS } from '@/lib/content/blog-posts';

const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://kelvyra.in').replace(/\/$/, '');

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const currentDate = new Date();

  const coreRoutes: MetadataRoute.Sitemap = [
    { url: siteUrl, lastModified: currentDate, changeFrequency: 'weekly', priority: 1.0 },
    { url: `${siteUrl}/web-development`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/lead-generation`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/services`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.9 },
    { url: `${siteUrl}/work`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.8 },
    { url: `${siteUrl}/start-a-project`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${siteUrl}/about`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${siteUrl}/blog`, lastModified: currentDate, changeFrequency: 'weekly', priority: 0.7 },
    { url: `${siteUrl}/contact`, lastModified: currentDate, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${siteUrl}/privacy`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.3 },
    { url: `${siteUrl}/terms`, lastModified: currentDate, changeFrequency: 'yearly', priority: 0.3 },
  ];

  // Canonical service detail routes (no hash fragments)
  const serviceRoutes: MetadataRoute.Sitemap = SITE_CONFIG.services.map((service) => ({
    url: `${siteUrl}/services/${service.slug}`,
    lastModified: currentDate,
    changeFrequency: 'monthly',
    priority: 0.8,
  }));

  // Canonical blog post routes
  const blogRoutes: MetadataRoute.Sitemap = FALLBACK_BLOG_POSTS.map((post) => ({
    url: `${siteUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updated_at || post.published_at),
    changeFrequency: 'monthly',
    priority: 0.7,
  }));

  return [...coreRoutes, ...serviceRoutes, ...blogRoutes];
}
