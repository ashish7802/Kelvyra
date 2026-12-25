'use server';

import { revalidatePath } from 'next/cache';
import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { verifyAdminSession } from './admin-leads';
import { FALLBACK_BLOG_POSTS, type BlogPostEntry } from '@/lib/content/blog-posts';

export interface AdminBlogPost extends BlogPostEntry {
  published: boolean;
}

function toSlug(input: string): string {
  return input
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '');
}

function mapRow(row: Record<string, unknown>): AdminBlogPost {
  return {
    id: String(row.id),
    slug: String(row.slug),
    title: String(row.title),
    excerpt: String(row.excerpt || ''),
    content: String(row.content || ''),
    category: String(row.category || 'Web Development'),
    reading_time_mins: Number(row.reading_time_mins || 5),
    published_at: String(row.published_at || new Date().toISOString()),
    updated_at: String(row.updated_at || row.published_at || new Date().toISOString()),
    author: row.author ? String(row.author) : 'Ashish Yadav',
    featured: Boolean(row.featured),
    published: row.published !== false,
  };
}

function fallbackAdminPosts(): AdminBlogPost[] {
  return FALLBACK_BLOG_POSTS.map((p) => ({
    ...p,
    author: p.author || 'Ashish Yadav',
    featured: Boolean(p.featured),
    published: true,
  }));
}

/**
 * Fetches blog posts. Reads from Supabase `blog` table when configured and populated,
 * otherwise falls back gracefully to FALLBACK_BLOG_POSTS.
 */
export async function getBlogPosts(includeUnpublished = false): Promise<AdminBlogPost[]> {
  if (!isSupabaseConfigured()) {
    return fallbackAdminPosts();
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return fallbackAdminPosts();
  }

  try {
    let query = supabase
      .from('blog')
      .select('*')
      .order('published_at', { ascending: false });

    if (!includeUnpublished) {
      query = query.eq('published', true);
    }

    const { data, error } = await query;
    if (error || !data || data.length === 0) {
      return fallbackAdminPosts();
    }

    return data.map((row) => mapRow(row as Record<string, unknown>));
  } catch {
    return fallbackAdminPosts();
  }
}

/**
 * Creates or updates a blog post (Admin only).
 */
export async function upsertBlogPost(post: Partial<AdminBlogPost>) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: 'Unauthorized' };
  }

  const title = (post.title || '').trim();
  if (!title) {
    return { success: false, message: 'Title is required.' };
  }

  const slug = toSlug(post.slug || title);
  if (!slug) {
    return { success: false, message: 'Valid slug could not be generated.' };
  }

  const nowIso = new Date().toISOString();
  const payload = {
    slug,
    title,
    excerpt: (post.excerpt || '').trim(),
    content: post.content || '',
    category: (post.category || 'Web Development').trim(),
    author: (post.author || 'Ashish Yadav').trim(),
    reading_time_mins: Math.max(1, Number(post.reading_time_mins || 5)),
    featured: Boolean(post.featured),
    published: post.published ?? true,
    published_at: post.published_at || nowIso,
    updated_at: nowIso,
  };

  if (!isSupabaseConfigured()) {
    return {
      success: true,
      message: 'Blog post saved in preview mode (Supabase not configured).',
      post: { id: post.id || `local-${Date.now()}`, ...payload } as AdminBlogPost,
    };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return { success: false, message: 'Database client error (check SUPABASE_SERVICE_ROLE_KEY).' };
  }

  try {
    if (post.id && !post.id.startsWith('b') && !post.id.startsWith('local-')) {
      const { data: updated, error } = await supabase
        .from('blog')
        .update(payload)
        .eq('id', post.id)
        .select('*')
        .single();

      if (error) return { success: false, message: error.message };
      revalidatePath('/blog');
      revalidatePath(`/blog/${slug}`);
      revalidatePath('/sitemap.xml');
      return {
        success: true,
        message: 'Blog post updated successfully.',
        post: mapRow(updated as Record<string, unknown>),
      };
    }

    const { data: inserted, error } = await supabase
      .from('blog')
      .upsert(payload, { onConflict: 'slug' })
      .select('*')
      .single();

    if (error) return { success: false, message: error.message };
    revalidatePath('/blog');
    revalidatePath(`/blog/${slug}`);
    revalidatePath('/sitemap.xml');
    return {
      success: true,
      message: 'Blog post saved successfully.',
      post: mapRow(inserted as Record<string, unknown>),
    };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : 'Failed to save blog post.',
    };
  }
}

/**
 * Deletes a blog post (Admin only).
 */
export async function deleteBlogPost(id: string, slug?: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: 'Unauthorized' };
  }

  if (!isSupabaseConfigured()) {
    return { success: true, message: 'Blog post removed in preview mode.' };
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return { success: false, message: 'Database client error.' };
  }

  try {
    const { error } = await supabase.from('blog').delete().eq('id', id);
    if (error) return { success: false, message: error.message };
    revalidatePath('/blog');
    if (slug) revalidatePath(`/blog/${slug}`);
    revalidatePath('/sitemap.xml');
    return { success: true, message: 'Blog post deleted successfully.' };
  } catch (err) {
    return {
      success: false,
      message: err instanceof Error ? err.message : 'Failed to delete blog post.',
    };
  }
}
