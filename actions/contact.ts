'use server';

import { z } from 'zod';
import { createClient } from '@/lib/supabase/server';
import { isResendConfigured, sendInquiryAutoReply, sendAdminInquiryNotification } from '@/lib/email';

const ContactSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters.'),
  email: z.string().email('Invalid email structure.'),
  serviceType: z.string().min(1, 'Please select a service vertical.'),
  details: z.string().min(10, 'Specification details must be at least 10 characters.'),
});

export type ContactInput = z.infer<typeof ContactSchema>;

export async function submitInquiry(prevState: unknown, formData: FormData) {
  const name = formData.get('name') as string;
  const email = formData.get('email') as string;
  const serviceType = formData.get('serviceType') as string;
  const details = formData.get('details') as string;

  // Validate fields
  const validation = ContactSchema.safeParse({ name, email, serviceType, details });
  
  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  try {
    const supabase = await createClient();
    
    // Only attempt database insert if Supabase is configured
    if (supabase) {
      try {
        const { error } = await supabase
          .from('contacts')
          .insert([
            {
              name: validation.data.name,
              email: validation.data.email,
              service_type: validation.data.serviceType,
              details: validation.data.details,
              status: 'pending'
            }
          ]);

        if (error) {
          console.error('Supabase contact submission error:', error.message);
        }
      } catch (dbErr) {
        console.error('Supabase contact submission error:', dbErr);
      }
    }

    // Check if email service (Resend) is configured
    if (!isResendConfigured()) {
      return {
        success: true,
        message: 'Email service is being configured. Please contact us directly at kelvyra@outlook.com.',
      };
    }

    // Trigger Resend email pipelines when configured
    await sendInquiryAutoReply(validation.data.email, validation.data.name, validation.data.serviceType);
    await sendAdminInquiryNotification(validation.data.name, validation.data.email, validation.data.serviceType, validation.data.details);

    return {
      success: true,
      message: 'Specifications received. Edge transmission completed.',
    };
  } catch (err: unknown) {
    console.error('Inquiry transmission failed:', err);
    return {
      success: false,
      message: 'Edge routing failure. Please retry.',
    };
  }
}
