export const dynamic = 'force-dynamic';

import React from 'react';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { createClient } from '@/lib/supabase/server';
import ReactMarkdown from 'react-markdown';
import { Metadata } from 'next';

interface BlogPostPageProps {
  params: Promise<{ slug: string }>;
}

const fallbackPosts = [
  {
    slug: 'nextjs-15-server-actions-optimization',
    title: 'Optimizing Server Actions in Next.js 15 for Production',
    excerpt: 'A deep-dive technical analysis of security parameters and execution routing within Next.js 15 App Router.',
    content: `# Next.js 15 Server Actions

Server Actions in Next.js 15 provide a powerful way to handle form submissions and database writes directly without building intermediate API controllers. However, securing these endpoints requires deep architectural discipline.

## 1. Direct Argument Verification

Always validate the parameters passed to Server Actions using structural schemas (like Zod). 

\`\`\`typescript
// Define action schema
const InquirySchema = z.object({
  email: z.string().email(),
  details: z.string().min(10)
});
\`\`\`

Never trust client inputs without sanitization.`,
    category: 'Engineering',
    reading_time_mins: 6,
    published_at: new Date().toISOString()
  },
  {
    slug: 'webgl-shaders-gpu-performance-web',
    title: 'Crafting 60FPS WebGL Graphics with GPU Custom Shaders',
    excerpt: 'How to optimize WebGL shaders using React Three Fiber to maintain high frame-rates on mobile devices.',
    content: `# WebGL Shaders & GPU Performance

WebGL enables rich interactive visual mockups on the web, but unoptimized render loops can freeze browser threads.

## GPU Compile Budgets

WebGL custom shaders compile at runtime, meaning your shader size directly dictates initial scene load times.

\`\`\`glsl
// GLSL Shading
uniform float u_time;
varying vec2 v_uv;

void main() {
  vec2 uv = v_uv;
  vec3 col = 0.5 + 0.5 * cos(u_time + uv.xyx + vec3(0, 2, 4));
  gl_FragColor = vec4(col, 1.0);
}
\`\`\`

Avoid heavy computations in the fragment shader. Utilize vertex attribute buffers to scale render efficiency.`,
    category: 'WebGL',
    reading_time_mins: 8,
    published_at: new Date().toISOString()
  }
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

  return fallbackPosts.find(p => p.slug === slug) || null;
}

export async function generateMetadata({ params }: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) return { title: 'Post Not Found' };
  
  return {
    title: `${post.title} — Kelvyra Blog`,
    description: post.excerpt,
    openGraph: {
      title: `${post.title} — Kelvyra Blog`,
      description: post.excerpt,
      type: 'article',
    }
  };
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const formattedDate = post.published_at 
    ? new Date(post.published_at).toLocaleDateString('en-US', {
        month: 'long',
        day: 'numeric',
        year: 'numeric'
      })
    : '';

  return (
    <section className="pt-32 pb-20 min-h-screen">
      <article className="container max-w-3xl">
        <div className="mb-8">
          <Link href="/blog" className="text-[#10b981] hover:underline text-sm font-mono flex items-center gap-1 mb-6">
            ← Back to insights index
          </Link>
          <div className="flex items-center gap-4 text-xs font-mono text-gray-500 mb-3">
            <span className="text-[#10b981] uppercase font-bold">{post.category}</span>
            <span>•</span>
            <span>{formattedDate}</span>
            <span>•</span>
            <span>{post.reading_time_mins} min read</span>
          </div>
          <h1 className="text-4xl md:text-5xl font-bold font-display gradient-text leading-tight mb-4">
            {post.title}
          </h1>
          <p className="text-gray-400 text-base leading-relaxed italic border-l border-white/10 pl-4 py-1">
            {post.excerpt}
          </p>
        </div>

        {/* Markdown Render Body */}
        <div className="prose prose-invert prose-emerald max-w-none text-gray-300 space-y-6 text-sm leading-relaxed border-t border-white/5 pt-8">
          <ReactMarkdown>{post.content}</ReactMarkdown>
        </div>
      </article>
    </section>
  );
}
