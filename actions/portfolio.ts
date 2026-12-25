'use server';

import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { verifyAdminSession } from './admin-leads';
import { SITE_CONFIG, VerifiedProject } from '@/lib/config/site';

/**
 * Fetches portfolio projects. Returns DB items if Supabase is available,
 * otherwise falls back to SITE_CONFIG.verifiedProjects.
 */
export async function getPortfolioProjects(includeUnpublished = false): Promise<VerifiedProject[]> {
  if (!isSupabaseConfigured()) {
    return includeUnpublished
      ? SITE_CONFIG.verifiedProjects
      : SITE_CONFIG.verifiedProjects.filter(p => p.published);
  }

  const supabase = createAdminClient();
  if (!supabase) {
    return SITE_CONFIG.verifiedProjects.filter(p => p.published);
  }

  let query = supabase
    .from('portfolio_projects')
    .select('*')
    .order('sort_order', { ascending: true });

  if (!includeUnpublished) {
    query = query.eq('published', true);
  }

  const { data, error } = await query;
  if (error || !data || data.length === 0) {
    return SITE_CONFIG.verifiedProjects.filter(p => p.published);
  }

  return data.map(item => ({
    id: item.id,
    slug: item.slug,
    title: item.title,
    category: item.category || item.technologies?.[0] || 'Web Systems',
    projectType: item.project_type || 'Concept Project / Product Demo',
    summary: item.summary,
    challenge: item.challenge,
    solution: item.solution,
    deliverables: item.deliverables,
    technologies: item.technologies,
    featured: item.featured,
    published: item.published,
    liveUrl: item.project_url || undefined,
  }));
}

/**
 * Creates or updates a portfolio project (Admin only).
 */
export async function upsertPortfolioProject(project: Partial<VerifiedProject>) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: 'Unauthorized' };
  }

  if (!isSupabaseConfigured()) {
    return { success: true, message: 'Project saved in preview mode' };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: 'Database client error' };

  const slug = project.slug || project.title?.toLowerCase().replace(/[^a-z0-9]+/g, '-') || 'project';

  const payload = {
    slug,
    title: project.title || 'Untitled Project',
    category: project.category || 'Web Systems',
    project_type: project.projectType || 'Concept Project / Product Demo',
    summary: project.summary || '',
    challenge: project.challenge || '',
    solution: project.solution || '',
    deliverables: project.deliverables || [],
    technologies: project.technologies || [],
    featured: Boolean(project.featured),
    published: project.published ?? true,
    project_url: project.liveUrl || null,
  };

  if (project.id) {
    const { data: existing } = await supabase
      .from('portfolio_projects')
      .select('id')
      .eq('id', project.id)
      .maybeSingle();

    if (existing) {
      const { error } = await supabase
        .from('portfolio_projects')
        .update(payload)
        .eq('id', project.id);

      if (error) return { success: false, message: error.message };
      return { success: true, message: 'Project updated successfully' };
    }
  }

  const { error } = project.id
    ? await supabase.from('portfolio_projects').insert({ id: project.id, ...payload })
    : await supabase.from('portfolio_projects').insert(payload);

  if (error) return { success: false, message: error.message };
  return { success: true, message: 'Project created successfully' };
}

/**
 * Deletes a portfolio project (Admin only).
 */
export async function deletePortfolioProject(id: string) {
  const auth = await verifyAdminSession();
  if (!auth.authorized) {
    return { success: false, message: 'Unauthorized' };
  }

  if (!isSupabaseConfigured()) {
    return { success: true, message: 'Project deleted (Preview mode)' };
  }

  const supabase = createAdminClient();
  if (!supabase) return { success: false, message: 'Database error' };

  const { error } = await supabase
    .from('portfolio_projects')
    .delete()
    .eq('id', id);

  if (error) return { success: false, message: error.message };
  return { success: true, message: 'Project deleted successfully' };
}
