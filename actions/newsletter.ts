'use server';

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';

const NewsletterSchema = z.object({
  email: z.string().email('Please submit a valid corporate email.'),
});

export async function subscribeNewsletter(prevState: unknown, formData: FormData) {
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
    const supabase = await createClient();

    // Fallback if Supabase is unconfigured
    if (!supabase) {
      return {
        success: true,
        message: 'Subscribed. Secure updates incoming.',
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
