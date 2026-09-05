'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { estimateReadingTime } from '@/lib/utils';

// Helper to authenticate admin calls
async function verifyAdmin() {
  const supabase = await createClient();
  if (!supabase) {
    throw new Error('Supabase is not configured in this environment.');
  }
  const { data: { user } } = await supabase.auth.getUser();
  if (!user) {
    throw new Error('Unauthorized admin invocation.');
  }
  return supabase;
}

/**
 * Creates or updates a blog post.
 */
export async function upsertBlogPost(formData: {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  category: string;
  tags: string[];
  published: boolean;
}) {
  const supabase = await verifyAdmin();
  const readingTime = estimateReadingTime(formData.content);

  const payload = {
    slug: formData.slug,
    title: formData.title,
    excerpt: formData.excerpt,
    content: formData.content,
    category: formData.category,
    tags: formData.tags,
    published: formData.published,
    reading_time_mins: readingTime,
    published_at: formData.published ? new Date().toISOString() : null,
  };

  let result;
  if (formData.id) {
    result = await supabase
      .from('blog')
      .update(payload)
      .eq('id', formData.id);
  } else {
    result = await supabase
      .from('blog')
      .insert([payload]);
  }

  if (result.error) {
    console.error('Upsert blog failed:', result.error.message);
    return { success: false, error: result.error.message };
  }

  revalidatePath('/blog');
  revalidatePath(`/blog/${formData.slug}`);
  return { success: true };
}

/**
 * Deletes a blog post by ID.
 */
export async function deleteBlogPost(id: string) {
  const supabase = await verifyAdmin();

  const { error } = await supabase
    .from('blog')
    .delete()
    .eq('id', id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/blog');
  return { success: true };
}



/**
 * Updates a contact submission status (e.g. reviewed, archived).
 */
export async function updateContactStatus(id: string, status: 'pending' | 'reviewed' | 'archived') {
  const supabase = await verifyAdmin();

  const { error } = await supabase
    .from('contacts')
    .update({ status })
    .eq('id', id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/admin/messages');
  return { success: true };
}

/**
 * Updates subscribers states.
 */
export async function updateSubscriberStatus(id: string, active: boolean) {
  const supabase = await verifyAdmin();

  const { error } = await supabase
    .from('newsletter')
    .update({ active })
    .eq('id', id);

  if (error) {
    return { success: false, error: error.message };
  }

  revalidatePath('/admin/subscribers');
  return { success: true };
}
