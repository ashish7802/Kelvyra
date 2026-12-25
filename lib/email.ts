import { Resend } from 'resend';
import { LeadSubmissionData } from './validation/lead';
import { LeadScoreResult } from './scoring/lead-score';
import { getAdminNotificationEmail, getProspectConfirmationEmail } from './email/templates';
import { SITE_CONFIG } from './config/site';

export function isResendConfigured(): boolean {
  const key = process.env.RESEND_API_KEY;
  return Boolean(
    key &&
    key.trim() !== '' &&
    !key.includes('mock') &&
    !key.includes('placeholder')
  );
}

let resendClient: Resend | null = null;

export function getResendClient(): Resend | null {
  if (!isResendConfigured()) {
    return null;
  }
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

/**
 * Resolves the from-email address using environment variable or standard fallback.
 */
function getFromEmail(): string {
  return process.env.RESEND_FROM_EMAIL || 'Kelvyra <onboarding@resend.dev>';
}

/**
 * Sends structured admin notification for a new project enquiry.
 */
export async function sendLeadAdminNotification(
  lead: LeadSubmissionData,
  scoreResult: LeadScoreResult,
  leadId: string
): Promise<{ success: boolean; configured: boolean; error?: unknown }> {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, configured: false };
  }

  const adminEmail = process.env.ADMIN_EMAIL || SITE_CONFIG.contact.email;
  const { html, text } = getAdminNotificationEmail(lead, scoreResult, leadId);

  try {
    await resend.emails.send({
      from: getFromEmail(),
      to: [adminEmail],
      replyTo: lead.email,
      subject: `[LEAD ${scoreResult.score}/100 - ${scoreResult.priority.toUpperCase()}] ${lead.fullName} (${lead.companyName || 'Individual'})`,
      html,
      text,
    });
    return { success: true, configured: true };
  } catch (error) {
    console.error('Failed to dispatch admin notification email via Resend:', error);
    return { success: false, configured: true, error };
  }
}

/**
 * Sends prospect confirmation email for an enquiry.
 */
export async function sendLeadProspectConfirmation(
  lead: LeadSubmissionData
): Promise<{ success: boolean; configured: boolean; error?: unknown }> {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, configured: false };
  }

  const { html, text } = getProspectConfirmationEmail(lead);

  try {
    await resend.emails.send({
      from: getFromEmail(),
      to: [lead.email],
      replyTo: process.env.ADMIN_EMAIL || SITE_CONFIG.contact.email,
      subject: `We received your project inquiry — Kelvyra`,
      html,
      text,
    });
    return { success: true, configured: true };
  } catch (error) {
    console.error('Failed to send prospect confirmation email via Resend:', error);
    return { success: false, configured: true, error };
  }
}

/**
 * Legacy support for simple contact auto-reply
 */
export async function sendInquiryAutoReply(email: string, name: string, serviceType: string) {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, configured: false };
  }

  try {
    const data = await resend.emails.send({
      from: getFromEmail(),
      to: [email],
      subject: 'Inquiry Transmission Received — Kelvyra',
      html: `
        <div style="background-color: #0b0f19; color: #ffffff; padding: 32px; font-family: sans-serif; border-radius: 8px; max-width: 600px; margin: 0 auto;">
          <h2 style="font-weight: 700; border-bottom: 1px solid #1e293b; padding-bottom: 16px; color: #06b6d4;">KELVYRA</h2>
          <p>Hello ${name},</p>
          <p>This is an automated receipt confirming that your project inquiry regarding <strong>${serviceType}</strong> has been received by our technical team in Lucknow.</p>
          <p>We will analyze the details and follow up with a technical assessment within 24 hours.</p>
          <br />
          <p style="color: #94a3b8; font-size: 0.85rem;">© 2026 Kelvyra. Built in Lucknow &bull; Serving businesses exclusively in India.</p>
        </div>
      `,
    });
    return { success: true, id: data.data?.id, configured: true };
  } catch (error) {
    console.error('Error transmitting Resend auto-reply:', error);
    return { success: false, configured: true, error };
  }
}

/**
 * Legacy support for simple admin inquiry notification
 */
export async function sendAdminInquiryNotification(name: string, email: string, serviceType: string, details: string) {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, configured: false };
  }

  const adminEmail = process.env.ADMIN_EMAIL || SITE_CONFIG.contact.email;

  try {
    const data = await resend.emails.send({
      from: getFromEmail(),
      to: [adminEmail],
      replyTo: email,
      subject: `[INQUIRY ALERT] ${serviceType}: ${name}`,
      html: `
        <div style="background-color: #0b0f19; color: #ffffff; padding: 32px; font-family: sans-serif; border-radius: 8px; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #06b6d4; margin-top: 0;">New Quick Inquiry Received</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Vertical:</strong> ${serviceType}</p>
          <p><strong>Details:</strong></p>
          <div style="background-color: #111827; padding: 14px; border-radius: 6px; font-family: monospace; white-space: pre-wrap; font-size: 13px;">${details}</div>
        </div>
      `,
    });
    return { success: true, id: data.data?.id, configured: true };
  } catch (error) {
    console.error('Error transmitting Resend admin notification:', error);
    return { success: false, configured: true, error };
  }
}
