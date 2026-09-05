export const dynamic = 'force-dynamic';

import React from 'react';
import { createClient } from '@/lib/supabase/server';
import BlogCard from '@/components/BlogCard';

const fallbackPosts = [
  {
    id: 'b1',
    slug: 'nextjs-15-server-actions-optimization',
    title: 'Optimizing Server Actions in Next.js 15 for Production',
    excerpt: 'A deep-dive technical analysis of security parameters and execution routing within Next.js 15 App Router.',
    category: 'Engineering',
    reading_time_mins: 6,
    published_at: new Date().toISOString()
  },
  {
    id: 'b2',
    slug: 'webgl-shaders-gpu-performance-web',
    title: 'Crafting 60FPS WebGL Graphics with GPU Custom Shaders',
    excerpt: 'How to optimize WebGL shaders using React Three Fiber to maintain high frame-rates on mobile devices.',
    category: 'WebGL',
    reading_time_mins: 8,
    published_at: new Date().toISOString()
  }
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

  return (
    <section className="pt-32 pb-20 min-h-screen">
      <div className="container">
        <div className="max-w-2xl mb-12">
          <span className="section-tag">PUBLICATIONS</span>
          <h1 className="text-4xl font-bold font-display gradient-text mb-4">Engineering Insights.</h1>
          <p className="text-gray-400">Deep-dives, tutorials, and specifications written by our design engineers regarding modern web technologies.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {posts.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>
      </div>
    </section>
  );
}
