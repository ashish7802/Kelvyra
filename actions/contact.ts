'use server';

import { z } from 'zod';
import { headers } from 'next/headers';
import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { isResendConfigured, sendInquiryAutoReply, sendAdminInquiryNotification } from '@/lib/email';
import { calculateLeadScore } from '@/lib/scoring/lead-score';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { addMockLead } from '@/lib/storage/mock-leads';

const ContactSchema = z.object({
  name: z.string().trim().min(2, 'Name must be at least 2 characters.').max(100),
  email: z.string().trim().email('Please enter a valid email address.').max(150),
  serviceType: z.string().min(1, 'Please select a service vertical.'),
  details: z.string().trim().min(10, 'Specification details must be at least 10 characters.').max(2000),
  website_confirm: z.string().max(0, 'Spam detected').optional().or(z.literal('')),
});

export type ContactInput = z.infer<typeof ContactSchema>;

export async function submitInquiry(prevState: unknown, formData: FormData) {
  const name = (formData.get('name') as string) || '';
  const email = (formData.get('email') as string) || '';
  const serviceType = (formData.get('serviceType') as string) || '';
  const details = (formData.get('details') as string) || '';
  const website_confirm = (formData.get('website_confirm') as string) || '';

  // Spam Honeypot Check
  if (website_confirm && website_confirm.length > 0) {
    return { success: true, message: 'Inquiry received.' };
  }

  // Rate Limiting Check
  const headersList = await headers();
  const clientIp =
    headersList.get('x-forwarded-for')?.split(',')[0].trim() ||
    headersList.get('x-real-ip') ||
    'unknown-client';
  const rateLimit = checkRateLimit(`contact-submit:${clientIp}`, 6, 15 * 60 * 1000);
  if (!rateLimit.success) {
    return {
      success: false,
      message: 'Too many submissions received. Please wait a few minutes before trying again.',
    };
  }

  // Validate fields
  const validation = ContactSchema.safeParse({
    name,
    email,
    serviceType,
    details,
    website_confirm,
  });

  if (!validation.success) {
    return {
      success: false,
      errors: validation.error.flatten().fieldErrors,
    };
  }

  const validData = validation.data;

  try {
    // Lead scoring calculation
    const scoreResult = calculateLeadScore({
      serviceInterests: [validData.serviceType],
      budgetRange: 'Standard',
      timeline: '1-2 Months',
      projectDescription: validData.details,
    });

    // Database insert requirement
    if (!isSupabaseConfigured()) {
      addMockLead({
        full_name: validData.name,
        email: validData.email,
        phone: null,
        company_name: null,
        website_url: null,
        service_interests: [validData.serviceType],
        budget_range: 'Standard',
        timeline: '1 - 2 Months',
        business_challenge: null,
        project_description: validData.details,
        referral_source: 'Contact Form',
        privacy_consent: true,
        status: 'new',
        score: scoreResult.score,
        priority: scoreResult.priority,
        scoring_reasons: scoreResult.reasons,
        ai_summary: `Direct inquiry for ${validData.serviceType}: ${validData.details.slice(0, 100)}...`,
        assigned_to: null,
      });

      return {
        success: true,
        message: 'Your inquiry has been received. Our team in Lucknow will review your requirements and reply within 24 business hours.',
      };
    }

    const supabase = createAdminClient();
    if (!supabase) {
      return {
        success: false,
        message: 'Database service is currently unavailable. Please contact us directly at contact@kelvyra.in.',
      };
    }

    const { data: insertedLead, error: insertError } = await supabase
      .from('leads')
      .insert({
        full_name: validData.name,
        email: validData.email,
        service_interests: [validData.serviceType],
        budget_range: 'Standard',
        timeline: 'Flexible',
        project_description: validData.details,
        privacy_consent: true,
        status: 'new',
        score: scoreResult.score,
        priority: scoreResult.priority,
        scoring_reasons: scoreResult.reasons,
      })
      .select('id')
      .single();

    if (insertError || !insertedLead) {
      console.error('Supabase contact submission error:', insertError);
      return {
        success: false,
        message: 'Unable to save inquiry to database. Please email us directly at contact@kelvyra.in.',
      };
    }

    await supabase.from('lead_activities').insert({
      lead_id: insertedLead.id,
      activity_type: 'created',
      description: `Quick inquiry submitted via contact form. Initial score: ${scoreResult.score}/100.`,
    });

    // Check if email service (Resend) is configured
    if (!isResendConfigured()) {
      return {
        success: true,
        message: 'Inquiry recorded in database. Email service is being configured. Please contact us directly at contact@kelvyra.in if urgent.',
      };
    }

    // Trigger Resend email pipelines when configured
    await sendInquiryAutoReply(validData.email, validData.name, validData.serviceType);
    await sendAdminInquiryNotification(validData.name, validData.email, validData.serviceType, validData.details);

    return {
      success: true,
      message: 'Your inquiry has been received. Our team will review and reply within 24 business hours.',
    };
  } catch (err: unknown) {
    console.error('Inquiry transmission failed:', err);
    return {
      success: false,
      message: 'Transmission failure. Please email us directly at contact@kelvyra.in.',
    };
  }
}
