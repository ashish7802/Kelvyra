'use server';

import { z } from 'zod';
import { headers } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { checkRateLimit } from '@/lib/security/rate-limit';

const NewsletterSchema = z.object({
  email: z.string().trim().email('Please submit a valid corporate email.'),
});

export async function subscribeNewsletter(prevState: unknown, formData: FormData) {
  const headersList = await headers();
  const clientIp =
    headersList.get('x-forwarded-for')?.split(',')[0].trim() ||
    headersList.get('x-real-ip') ||
    'unknown-client';

  const rateLimit = checkRateLimit(`newsletter-sub:${clientIp}`, 6, 15 * 60 * 1000);
  if (!rateLimit.success) {
    return {
      success: false,
      message: 'Too many subscription attempts. Please wait a few minutes.',
    };
  }

  const email = formData.get('email') as string;

  // Validate fields
  const validation = NewsletterSchema.safeParse({ email });
  
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  try {
    // Fallback if Supabase is unconfigured
    if (!isSupabaseConfigured()) {
      return {
        success: true,
        message: 'Subscribed. Secure updates incoming.',
      };
    }

    const supabase = createAdminClient();
    if (!supabase) {
      return {
        success: false,
        message: 'Database service unavailable. Please try again later.',
      };
    }

    // Check duplicate email
    const { data, error: selectError } = await supabase
      .from('newsletter')
      .select('id, email')
      .eq('email', validation.data.email)
      .maybeSingle();

    if (selectError) {
      console.error('Newsletter check error:', selectError.message);
    }

    if (data) {
      return {
        success: true,
        message: 'This email is already registered for secure updates.',
      };
    }

    // Insert new subscriber
    const { error: insertError } = await supabase
      .from('newsletter')
      .insert([
        {
          email: validation.data.email,
          active: true
        }
      ]);

    if (insertError) {
      if (insertError.code === '23505') {
        return {
          success: true,
          message: 'This email is already registered for secure updates.',
        };
      }
      console.error('Newsletter database insertion failure:', insertError.message);
      return {
        success: false,
        message: 'Registration failed. Database node issue.',
      };
    }

    return {
      success: true,
      message: 'Subscribed. Secure updates incoming.',
    };
  } catch (err) {
    console.error('Newsletter flow crashed:', err);
    return {
      success: false,
      message: 'Platform routing failure. Please retry.',
    };
  }
}
