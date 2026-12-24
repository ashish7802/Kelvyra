'use server';

import { createClient } from '@/lib/supabase/server';
import { revalidatePath } from 'next/cache';
import { estimateReadingTime } from '@/lib/utils';

const ALLOWED_ROLES = new Set(['owner', 'admin', 'manager']);

// Helper to authenticate & authorize admin calls strictly via ADMIN_EMAIL or admin_profiles role
async function verifyAdmin() {
  const supabase = await createClient();
  if (!supabase) {
    throw new Error('Supabase is not configured in this environment.');
  }
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user || !user.email) {
    throw new Error('Unauthorized admin invocation.');
  }

  const allowedEmail = (process.env.ADMIN_EMAIL || 'ashish@kelvyra.in').toLowerCase();
  const isOwnerEmail = user.email.toLowerCase() === allowedEmail;

  if (!isOwnerEmail) {
    const { data: profile } = await supabase
      .from('admin_profiles')
      .select('role, is_active')
      .eq('id', user.id)
      .maybeSingle();

    if (!profile || !profile.is_active || !ALLOWED_ROLES.has(profile.role)) {
      throw new Error('Forbidden: Admin role required.');
    }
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
  const supabase = await verifyAdmin();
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
  const supabase = await verifyAdmin();
  const { error } = await supabase.from('contacts').update({ status }).eq('id', id);
  if (error) {
    return { success: false, error: error.message };
  }
  revalidatePath('/admin');
  return { success: true };
}

export async function updateSubscriberStatus(id: string, active: boolean) {
  const supabase = await verifyAdmin();
  const { error } = await supabase.from('newsletter').update({ active }).eq('id', id);
  if (error) {
    return { success: false, error: error.message };
  }
  revalidatePath('/admin');
  return { success: true };
}
