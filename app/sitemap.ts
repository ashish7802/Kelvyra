export const dynamic = 'force-dynamic';

import { MetadataRoute } from 'next';
import { createClient } from '@/lib/supabase/server';

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const baseUrl = 'https://kelvyra.com';

  // Base paths
  const sitemaps: MetadataRoute.Sitemap = [
    { url: baseUrl, lastModified: new Date() },
    { url: `${baseUrl}/services`, lastModified: new Date() },
    { url: `${baseUrl}/blog`, lastModified: new Date() },
  ];

  try {
    const supabase = await createClient();

    if (supabase) {
      // 1. Services slugs
      const { data: services } = await supabase.from('services').select('slug');
      if (services) {
        services.forEach(s => {
          sitemaps.push({
            url: `${baseUrl}/services/${s.slug}`,
            lastModified: new Date(),
          });
        });
      }

      // 2. Blog slugs
      const { data: blog } = await supabase.from('blog').select('slug').eq('published', true);
      if (blog) {
        blog.forEach(b => {
          sitemaps.push({
            url: `${baseUrl}/blog/${b.slug}`,
            lastModified: new Date(),
          });
        });
      }
    } else {
      // Static fallback slugs when Supabase is not configured
      const staticServiceSlugs = [
        'custom-web-development',
        'webgl-3d-experiences',
        'backend-architecture',
        'infrastructure-devops',
      ];
      staticServiceSlugs.forEach(slug => {
        sitemaps.push({
          url: `${baseUrl}/services/${slug}`,
          lastModified: new Date(),
        });
      });

      const staticBlogSlugs = [
        'nextjs-15-enterprise-performance-guide',
        'zero-trust-api-architecture-edge',
        'webgl-shaders-gpu-performance-web',
      ];
      staticBlogSlugs.forEach(slug => {
        sitemaps.push({
          url: `${baseUrl}/blog/${slug}`,
          lastModified: new Date(),
        });
      });
    }
  } catch (error) {
    console.warn('Sitemap dynamic data fetching failed:', error);
  }

  return sitemaps;
}
