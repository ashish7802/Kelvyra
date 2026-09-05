import { Resend } from 'resend';

// Helper to determine whether Resend API key is configured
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

function getResendClient(): Resend | null {
  if (!isResendConfigured()) {
    return null;
  }
  if (!resendClient) {
    resendClient = new Resend(process.env.RESEND_API_KEY);
  }
  return resendClient;
}

/**
 * Transmits an automated reply to the user who inquired.
 */
export async function sendInquiryAutoReply(email: string, name: string, serviceType: string) {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, configured: false };
  }

  try {
    const data = await resend.emails.send({
      from: 'Kelvyra Engineering <hello@kelvyra.com>',
      to: [email],
      subject: 'Inquiry Transmission Received — Kelvyra',
      html: `
        <div style="background-color: #050505; color: #ffffff; padding: 40px; font-family: sans-serif; border: 1px solid #1a1a1a; max-width: 600px; margin: 0 auto;">
          <h2 style="font-weight: 700; border-bottom: 1px solid #1a1a1a; padding-bottom: 20px; color: #10b981;">KELVYRA</h2>
          <p>Hello ${name},</p>
          <p>This is an automated receipt confirming that your project specifications regarding <strong>${serviceType}</strong> have been securely queued in our systems.</p>
          <p>Our lead systems architect will analyze the details and follow up with a technical proposal within 24 hours.</p>
          <br />
          <p style="color: #9ca3af; font-size: 0.8rem;">© 2026 Kelvyra. Deployed at the edge.</p>
        </div>
      `,
    });
    return { success: true, id: data.data?.id };
  } catch (error) {
    console.error('Error transmitting Resend auto-reply:', error);
    return { success: false, error };
  }
}

/**
 * Transmits an internal administrative notification when an inquiry is received.
 */
export async function sendAdminInquiryNotification(name: string, email: string, serviceType: string, details: string) {
  const resend = getResendClient();
  if (!resend) {
    return { success: false, configured: false };
  }

  const adminEmail = process.env.ADMIN_EMAIL || 'hello@kelvyra.com';

  try {
    const data = await resend.emails.send({
      from: 'Kelvyra Alerts <alerts@kelvyra.com>',
      to: [adminEmail],
      subject: `[ALERT] New Project Inquiry: ${serviceType}`,
      html: `
        <div style="background-color: #050505; color: #ffffff; padding: 40px; font-family: sans-serif; max-width: 600px; margin: 0 auto;">
          <h2 style="color: #3b82f6;">New Inquiry Received</h2>
          <p><strong>Name:</strong> ${name}</p>
          <p><strong>Email:</strong> ${email}</p>
          <p><strong>Vertical:</strong> ${serviceType}</p>
          <p><strong>Details:</strong></p>
          <div style="background-color: #111111; padding: 15px; border-radius: 6px; font-family: monospace; white-space: pre-wrap;">${details}</div>
        </div>
      `,
    });
    return { success: true, id: data.data?.id };
  } catch (error) {
    console.error('Error transmitting Resend admin notification:', error);
    return { success: false, error };
  }
}
