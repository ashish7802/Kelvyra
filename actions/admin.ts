'use server';

import { createAdminClient } from '@/lib/supabase/admin';
import { verifyAdminSession } from '@/actions/admin-leads';
import { revalidatePath } from 'next/cache';
import { estimateReadingTime } from '@/lib/utils';

async function getAuthorizedAdminDb() {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    throw new Error(auth.error || 'Unauthorized admin invocation.');
  }
  const supabase = createAdminClient();
  if (!supabase) {
    throw new Error('SUPABASE_SERVICE_ROLE_KEY is missing in this environment.');
  }
  return supabase;
}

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
  const supabase = await getAuthorizedAdminDb();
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

  const result = formData.id
    ? await supabase.from('blog').update(payload).eq('id', formData.id)
    : await supabase.from('blog').insert([payload]);

  if (result.error) {
    console.error('Upsert blog failed:', result.error.message);
    return { success: false, error: result.error.message };
  }

  revalidatePath('/blog');
  revalidatePath(`/blog/${formData.slug}`);
  return { success: true };
}

export async function deleteBlogPost(id: string) {
  const supabase = await getAuthorizedAdminDb();
  const { error } = await supabase.from('blog').delete().eq('id', id);
  if (error) {
    return { success: false, error: error.message };
  }
  revalidatePath('/blog');
  return { success: true };
}

export async function updateContactStatus(
  id: string,
  status: 'pending' | 'reviewed' | 'archived'
) {
  const supabase = await getAuthorizedAdminDb();
  const { error } = await supabase.from('contacts').update({ status }).eq('id', id);
  if (error) {
    return { success: false, error: error.message };
  }
  revalidatePath('/admin');
  return { success: true };
}

export async function updateSubscriberStatus(id: string, active: boolean) {
  const supabase = await getAuthorizedAdminDb();
  const { error } = await supabase.from('newsletter').update({ active }).eq('id', id);
  if (error) {
    return { success: false, error: error.message };
  }
  revalidatePath('/admin');
  return { success: true };
}
