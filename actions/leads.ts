'use server';

import { headers } from 'next/headers';
import { leadSubmissionSchema, LeadSubmissionData } from '@/lib/validation/lead';
import { calculateLeadScore, LeadScoreResult } from '@/lib/scoring/lead-score';
import { generateLeadSummary } from '@/lib/ai/lead-summary';
import { checkRateLimit } from '@/lib/security/rate-limit';
import { createAdminClient } from '@/lib/supabase/admin';
import { isSupabaseConfigured } from '@/lib/supabase/client';
import { sendLeadAdminNotification, sendLeadProspectConfirmation } from '@/lib/email';
import { addMockLead } from '@/lib/storage/mock-leads';

export interface LeadSubmissionResponse {
  success: boolean;
  message: string;
  leadId?: string;
  score?: number;
  priority?: string;
  reasons?: string[];
  errors?: Record<string, string[]>;
}

export async function submitProjectInquiry(
  rawInput: unknown
): Promise<LeadSubmissionResponse> {
  try {
    // 1. Rate Limiting Check
    const headersList = await headers();
    const clientIp =
      headersList.get('x-forwarded-for')?.split(',')[0].trim() ||
      headersList.get('x-real-ip') ||
      'unknown-client';

    const rateLimit = checkRateLimit(`lead-submit:${clientIp}`, 6, 15 * 60 * 1000);
    if (!rateLimit.success) {
      return {
        success: false,
        message: 'Too many submissions received. Please wait a few minutes before submitting again.',
      };
    }

    // 2. Validate payload with Zod
    const validationResult = leadSubmissionSchema.safeParse(rawInput);
    if (!validationResult.success) {
      const fieldErrors: Record<string, string[]> = {};
      validationResult.error.issues.forEach(issue => {
        const path = issue.path.join('.');
        if (!fieldErrors[path]) fieldErrors[path] = [];
        fieldErrors[path].push(issue.message);
      });

      return {
        success: false,
        message: 'Please correct the highlighted fields and try again.',
        errors: fieldErrors,
      };
    }

    const data: LeadSubmissionData = validationResult.data;

    // 3. Spam Check: Honeypot field
    if (data.website_confirm && data.website_confirm.length > 0) {
      // Silently fail spam bots
      return {
        success: true,
        message: 'Inquiry received.',
      };
    }

    // 4. Spam Check: Submission time check (if timestamp provided, ensure at least 2s elapsed)
    if (data.formLoadedAt) {
      const loadedAt = typeof data.formLoadedAt === 'string' ? parseInt(data.formLoadedAt, 10) : data.formLoadedAt;
      if (!isNaN(loadedAt) && Date.now() - loadedAt < 2000) {
        return {
          success: false,
          message: 'Submission was submitted too rapidly. Please review your information.',
        };
      }
    }

    // 5. Deterministic Lead Scoring
    const scoring: LeadScoreResult = calculateLeadScore({
      serviceInterests: data.serviceInterests,
      budgetRange: data.budgetRange,
      timeline: data.timeline,
      projectDescription: data.projectDescription,
      businessChallenge: data.businessChallenge,
      websiteUrl: data.websiteUrl,
      companyName: data.companyName,
    });

    // 6. Optional Gemini Executive Summary
    const aiSummary = await generateLeadSummary(
      {
        serviceInterests: data.serviceInterests,
        budgetRange: data.budgetRange,
        timeline: data.timeline,
        projectDescription: data.projectDescription,
        businessChallenge: data.businessChallenge,
        websiteUrl: data.websiteUrl,
        companyName: data.companyName,
      },
      scoring
    );

    // 7. Check Supabase Persistence
    if (!isSupabaseConfigured()) {
      const mockLead = addMockLead({
        full_name: data.fullName,
        email: data.email,
        phone: data.phone || null,
        company_name: data.companyName || null,
        website_url: data.websiteUrl || null,
        service_interests: data.serviceInterests,
        budget_range: data.budgetRange,
        timeline: data.timeline,
        business_challenge: data.businessChallenge || null,
        project_description: data.projectDescription,
        referral_source: data.referralSource || null,
        privacy_consent: data.privacyConsent,
        status: 'new',
        score: scoring.score,
        priority: scoring.priority,
        scoring_reasons: scoring.reasons,
        ai_summary: aiSummary,
        assigned_to: null,
      });

      return {
        success: true,
        leadId: mockLead.id,
        score: scoring.score,
        priority: scoring.priority,
        reasons: scoring.reasons,
        message:
          'Your project inquiry has been analyzed and registered. Our engineering leadership will review your specifications and follow up within 24 business hours.',
      };
    }

    const supabase = createAdminClient();
    if (!supabase) {
      console.error(
        'Supabase admin client unavailable. Check that SUPABASE_SERVICE_ROLE_KEY is set in the server environment.'
      );
      return {
        success: false,
        message:
          'Server database credentials are missing. Please configure SUPABASE_SERVICE_ROLE_KEY in .env.local and restart the development server, or contact contact@kelvyra.in.',
      };
    }

    // Insert lead into Supabase
    const { data: insertedLead, error: insertError } = await supabase
      .from('leads')
      .insert({
        full_name: data.fullName,
        email: data.email,
        phone: data.phone || null,
        company_name: data.companyName || null,
        website_url: data.websiteUrl || null,
        service_interests: data.serviceInterests,
        budget_range: data.budgetRange,
        timeline: data.timeline,
        business_challenge: data.businessChallenge || null,
        project_description: data.projectDescription,
        referral_source: data.referralSource || null,
        privacy_consent: data.privacyConsent,
        status: 'new',
        score: scoring.score,
        priority: scoring.priority,
        scoring_reasons: scoring.reasons,
        ai_summary: aiSummary,
      })
      .select('id')
      .single();

    if (insertError || !insertedLead) {
      console.error('Supabase lead insertion error:', insertError);
      return {
        success: false,
        message: 'Unable to save inquiry to database. Please email us directly at contact@kelvyra.in.',
      };
    }

    const leadId = insertedLead.id;

    // Record Lead Activity
    await supabase.from('lead_activities').insert({
      lead_id: leadId,
      activity_type: 'created',
      description: `Inbound inquiry received via Start a Project form. Initial score: ${scoring.score}/100 (${scoring.priority.toUpperCase()}).`,
      metadata: {
        scoreBreakdown: scoring.breakdown,
        reasons: scoring.reasons,
        clientIp,
      },
    });

    // 8. Dispatch Resend Transactional Emails (Asynchronous / Non-blocking)
    const adminEmailPromise = sendLeadAdminNotification(data, scoring, leadId).then(res => {
      if (res.configured && res.success) {
        supabase.from('lead_activities').insert({
          lead_id: leadId,
          activity_type: 'email_sent',
          description: 'Admin dispatch alert email sent successfully via Resend.',
        });
      } else if (res.configured && !res.success) {
        supabase.from('lead_activities').insert({
          lead_id: leadId,
          activity_type: 'email_failed',
          description: 'Failed to transmit admin notification email.',
        });
      }
    });

    const prospectEmailPromise = sendLeadProspectConfirmation(data).then(res => {
      if (res.configured && res.success) {
        supabase.from('lead_activities').insert({
          lead_id: leadId,
          activity_type: 'email_sent',
          description: 'Prospect confirmation receipt sent successfully via Resend.',
        });
      }
    });

    // Wait for email dispatch attempts without failing the client response
    await Promise.allSettled([adminEmailPromise, prospectEmailPromise]);

    return {
      success: true,
      leadId,
      score: scoring.score,
      priority: scoring.priority,
      reasons: scoring.reasons,
      message: 'Your project inquiry has been securely received! Our technical team in Lucknow will review your specifications and follow up within 24 business hours.',
    };
  } catch (error) {
    console.error('Unhandled submitProjectInquiry error:', error);
    return {
      success: false,
      message: 'An unexpected error occurred while transmitting your inquiry. Please email us at contact@kelvyra.in.',
    };
  }
}
