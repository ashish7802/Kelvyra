import { createClient as createSupabaseJsClient, type SupabaseClient } from '@supabase/supabase-js';

/**
 * Creates a server-only Supabase client using SUPABASE_SERVICE_ROLE_KEY.
 * Used strictly in protected server actions and API routes for bypass-RLS operations
 * like lead intake recording and administrative management.
 * Returns null if Supabase is unconfigured.
 */
export function createAdminClient(): SupabaseClient<any> | null {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (
    !supabaseUrl ||
    !serviceRoleKey ||
    supabaseUrl.trim() === '' ||
    serviceRoleKey.trim() === '' ||
    supabaseUrl.includes('placeholder')
  ) {
    return null;
  }

  return createSupabaseJsClient<any>(supabaseUrl, serviceRoleKey, {
    auth: {
      persistSession: false,
      autoRefreshToken: false,
    },
  });
}
