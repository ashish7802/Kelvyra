import { LeadSubmissionData } from '../validation/lead';
import { LeadScoreResult } from '../scoring/lead-score';
import { SITE_CONFIG } from '../config/site';

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

function sanitizeHttpUrl(rawUrl: string): string | null {
  const trimmed = rawUrl.trim();
  if (!trimmed) return null;
  const candidate = /^https?:\/\//i.test(trimmed) ? trimmed : `https://${trimmed}`;
  try {
    const parsed = new URL(candidate);
    if (parsed.protocol === 'http:' || parsed.protocol === 'https:') {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getAdminNotificationEmail(
  lead: LeadSubmissionData,
  scoreResult: LeadScoreResult,
  leadId: string
) {
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || 'https://www.kelvyra.in').replace(/\/$/, '');
  const adminLeadUrl = `${siteUrl}/admin`;
  const safeName = escapeHtml(lead.fullName);
  const safeEmail = escapeHtml(lead.email);
  const safeCompany = escapeHtml(lead.companyName || 'Not specified');
  const safeWebsiteUrl = lead.websiteUrl ? sanitizeHttpUrl(lead.websiteUrl) : null;
  const safeWebsiteLabel = lead.websiteUrl ? escapeHtml(lead.websiteUrl) : '';
  const safeServices = escapeHtml(lead.serviceInterests.join(', '));
  const safeBudget = escapeHtml(lead.budgetRange);
  const safeTimeline = escapeHtml(lead.timeline);
  const safeDescription = escapeHtml(lead.projectDescription);
  const safePriority = escapeHtml(scoreResult.priority);

  const priorityColor =
    scoreResult.priority === 'urgent'
      ? '#dc2626'
      : scoreResult.priority === 'high'
      ? '#ea580c'
      : scoreResult.priority === 'medium'
      ? '#0284c7'
      : '#64748b';

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>New Lead Inbound: ${safeName}</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a;">
  <div style="max-width: 600px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden;">
    <div style="background-color: #0b0f19; padding: 24px; border-bottom: 2px solid #06b6d4;">
      <h1 style="color: #ffffff; margin: 0; font-size: 20px; font-weight: 700; letter-spacing: -0.02em;">KELVYRA LEAD DISPATCH</h1>
      <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 13px;">Inbound Project Qualification Alert</p>
    </div>

    <div style="padding: 24px;">
      <!-- Score & Priority Badge -->
      <div style="display: flex; align-items: center; justify-content: space-between; background: #f1f5f9; padding: 14px 18px; border-radius: 8px; margin-bottom: 20px;">
        <div>
          <span style="font-size: 12px; font-weight: 600; color: #475569; text-transform: uppercase;">Calculated Fit Score</span>
          <div style="font-size: 24px; font-weight: 800; color: #0b0f19;">${scoreResult.score}<span style="font-size: 14px; font-weight: 500; color: #64748b;"> / 100</span></div>
        </div>
        <div style="background-color: ${priorityColor}; color: #ffffff; font-size: 12px; font-weight: 700; padding: 6px 14px; border-radius: 9999px; text-transform: uppercase; letter-spacing: 0.05em;">
          ${safePriority} PRIORITY
        </div>
      </div>

      <!-- Lead Summary Grid -->
      <table style="width: 100%; border-collapse: collapse; font-size: 14px; margin-bottom: 20px;">
        <tr>
          <td style="padding: 8px 0; color: #64748b; width: 35%; border-bottom: 1px solid #f1f5f9;">Prospect Name:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${safeName}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Corporate Email:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #0f172a; border-bottom: 1px solid #f1f5f9;"><a href="mailto:${safeEmail}" style="color: #0284c7; text-decoration: none;">${safeEmail}</a></td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Company:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${safeCompany}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Existing Site:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${safeWebsiteUrl ? `<a href="${escapeHtml(safeWebsiteUrl)}" target="_blank" style="color: #0284c7;">${safeWebsiteLabel}</a>` : 'None provided'}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Services Requested:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${safeServices}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Budget Tier:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${safeBudget}</td>
        </tr>
        <tr>
          <td style="padding: 8px 0; color: #64748b; border-bottom: 1px solid #f1f5f9;">Target Timeline:</td>
          <td style="padding: 8px 0; font-weight: 600; color: #0f172a; border-bottom: 1px solid #f1f5f9;">${safeTimeline}</td>
        </tr>
      </table>

      <!-- Project Description -->
      <div style="background: #f8fafc; border-left: 3px solid #06b6d4; padding: 14px 16px; border-radius: 0 8px 8px 0; margin-bottom: 24px;">
        <div style="font-size: 12px; font-weight: 700; color: #475569; text-transform: uppercase; margin-bottom: 6px;">Project Specifications:</div>
        <p style="margin: 0; font-size: 14px; line-height: 1.6; color: #1e293b; white-space: pre-wrap;">${safeDescription}</p>
      </div>

      <!-- Action Button -->
      <div style="text-align: center; margin-top: 24px;">
        <a href="${adminLeadUrl}" style="background-color: #0b0f19; color: #ffffff; display: inline-block; padding: 12px 28px; border-radius: 8px; font-weight: 600; text-decoration: none; font-size: 14px;">Open Lead in Admin Portal &rarr;</a>
      </div>
    </div>

    <div style="background-color: #f1f5f9; padding: 16px 24px; text-align: center; border-top: 1px solid #e2e8f0; font-size: 12px; color: #64748b;">
      Kelvyra Lead Management System &bull; Lucknow, Uttar Pradesh, India
    </div>
  </div>
</body>
</html>
  `;

  const text = `
NEW KELVYRA LEAD DISPATCH
===========================
Fit Score: ${scoreResult.score}/100 [${scoreResult.priority.toUpperCase()} PRIORITY]

Prospect: ${lead.fullName}
Email: ${lead.email}
Phone: ${lead.phone || 'N/A'}
Company: ${lead.companyName || 'N/A'}
Website: ${lead.websiteUrl || 'N/A'}
Services: ${lead.serviceInterests.join(', ')}
Budget: ${lead.budgetRange}
Timeline: ${lead.timeline}

Project Description:
${lead.projectDescription}

Admin Lead URL: ${adminLeadUrl}
  `;

  return { html, text };
}

export function getProspectConfirmationEmail(lead: LeadSubmissionData) {
  const firstName = lead.fullName.split(' ')[0] || lead.fullName;
  const safeFirstName = escapeHtml(firstName);
  const safeServices = escapeHtml(lead.serviceInterests.join(', '));
  const safeTimeline = escapeHtml(lead.timeline);
  const safeBudget = escapeHtml(lead.budgetRange);

  const html = `
<!DOCTYPE html>
<html>
<head>
  <meta charset="utf-8">
  <title>We received your project inquiry &mdash; Kelvyra</title>
</head>
<body style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Helvetica, Arial, sans-serif; background-color: #f8fafc; margin: 0; padding: 24px; color: #0f172a;">
  <div style="max-width: 580px; margin: 0 auto; background: #ffffff; border-radius: 12px; border: 1px solid #e2e8f0; overflow: hidden;">
    <div style="background-color: #0b0f19; padding: 28px 24px; border-bottom: 2px solid #06b6d4;">
      <h1 style="color: #ffffff; margin: 0; font-size: 22px; font-weight: 700; letter-spacing: -0.02em;">KELVYRA</h1>
      <p style="color: #94a3b8; margin: 4px 0 0 0; font-size: 13px;">Websites and AI lead systems that turn traffic into customers.</p>
    </div>

    <div style="padding: 28px 24px;">
      <p style="font-size: 16px; line-height: 1.6; margin-top: 0;">Hello ${safeFirstName},</p>

      <p style="font-size: 15px; line-height: 1.6; color: #334155;">
        Thank you for reaching out to Kelvyra. We have securely received your project specifications and requirements.
      </p>

      <div style="background: #f8fafc; border-radius: 8px; border: 1px solid #e2e8f0; padding: 18px; margin: 20px 0;">
        <h3 style="margin: 0 0 10px 0; font-size: 14px; text-transform: uppercase; letter-spacing: 0.05em; color: #475569;">Inquiry Summary</h3>
        <p style="margin: 4px 0; font-size: 14px; color: #0f172a;"><strong>Requested:</strong> ${safeServices}</p>
        <p style="margin: 4px 0; font-size: 14px; color: #0f172a;"><strong>Target Timeline:</strong> ${safeTimeline}</p>
        <p style="margin: 4px 0; font-size: 14px; color: #0f172a;"><strong>Budget Tier:</strong> ${safeBudget}</p>
      </div>

      <h3 style="font-size: 15px; color: #0f172a; margin: 20px 0 8px 0;">What happens next?</h3>
      <ol style="font-size: 14px; line-height: 1.6; color: #334155; padding-left: 20px; margin: 0 0 20px 0;">
        <li style="margin-bottom: 6px;">Our technical team will review your specifications against our engineering roadmap.</li>
        <li style="margin-bottom: 6px;">We will prepare an initial scope assessment and architecture recommendations.</li>
        <li>You will receive a direct, personal response within <strong>24 business hours</strong>.</li>
      </ol>

      <p style="font-size: 14px; line-height: 1.6; color: #334155;">
        If you have any immediate materials, Figma files, or documentation to share, feel free to reply directly to this email at <a href="mailto:${SITE_CONFIG.contact.email}" style="color: #0284c7; font-weight: 600; text-decoration: none;">${SITE_CONFIG.contact.email}</a>.
      </p>

      <div style="margin-top: 28px; padding-top: 20px; border-top: 1px solid #f1f5f9;">
        <p style="margin: 0; font-size: 14px; font-weight: 600; color: #0f172a;">Kelvyra Engineering Team</p>
        <p style="margin: 2px 0 0 0; font-size: 13px; color: #64748b;">Lucknow, Uttar Pradesh, India &bull; Serving businesses exclusively in India</p>
      </div>
    </div>

    <div style="background-color: #f1f5f9; padding: 14px 24px; text-align: center; font-size: 12px; color: #94a3b8;">
      &copy; 2026 Kelvyra. All rights reserved.
    </div>
  </div>
</body>
</html>
  `;

  const text = `
Hello ${firstName},

Thank you for reaching out to Kelvyra. We have securely received your project inquiry.

Summary of requested requirements:
- Services: ${lead.serviceInterests.join(', ')}
- Timeline: ${lead.timeline}
- Budget Tier: ${lead.budgetRange}

What happens next:
1. We will review your specifications against our engineering roadmap.
2. We will prepare an initial scope assessment.
3. You will receive a direct response within 24 business hours.

If you have additional materials, reply directly to ${SITE_CONFIG.contact.email}.

Best regards,
Kelvyra Engineering Team
Lucknow, Uttar Pradesh, India
  `;

  return { html, text };
}
