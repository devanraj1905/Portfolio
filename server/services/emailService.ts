import type { ContactPayload } from '../utils/contactValidation.ts';

const RESEND_ENDPOINT = 'https://api.resend.com/emails';
const DEFAULT_FROM_EMAIL = 'Portfolio Contact <onboarding@resend.dev>';
const DEFAULT_TO_EMAIL = 'devanraj167@gmail.com';
const EMAIL_TIMEOUT_MS = 8000;

export interface EmailSendResult {
  sent: boolean;
  skipped?: boolean;
  reason?: string;
}

export interface ResendEmailRequestBody {
  from: string;
  to: string[];
  reply_to?: string;
  subject: string;
  text: string;
  html: string;
}

export interface VisitorNotificationPayload {
  path: string;
  referrer: string;
  userAgent: string;
  screen: string;
  ipHash: string;
  visitedAt: string;
}

export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export function sanitizeHeaderLine(value: string): string {
  return value.replace(/[\r\n]+/g, ' ').replace(/\s+/g, ' ').trim();
}

export function buildResendPayload(
  payload: ContactPayload,
  options?: { from?: string; to?: string }
): ResendEmailRequestBody {
  const from = sanitizeHeaderLine(options?.from || '') || DEFAULT_FROM_EMAIL;
  const to = sanitizeHeaderLine(options?.to || '') || DEFAULT_TO_EMAIL;
  const cleanName = sanitizeHeaderLine(payload.name);
  const cleanEmail = sanitizeHeaderLine(payload.email);
  const cleanSubject = sanitizeHeaderLine(payload.subject);

  const safeNameHtml = escapeHtml(cleanName);
  const safeEmailHtml = escapeHtml(cleanEmail);
  const safeSubjectHtml = escapeHtml(cleanSubject);
  const safeMessageHtml = escapeHtml(payload.message).replace(/\r?\n/g, '<br />');

  return {
    from,
    to: [to],
    reply_to: cleanEmail,
    subject: `[Portfolio Contact] ${cleanSubject}`,
    text: [
      'New portfolio contact message',
      '',
      `Name: ${cleanName}`,
      `Email: ${cleanEmail}`,
      `Subject: ${cleanSubject}`,
      '',
      'Message:',
      payload.message,
    ].join('\n'),
    html: [
      '<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">',
      '<h2 style="margin: 0 0 12px;">New Portfolio Contact Message</h2>',
      `<p style="margin: 4px 0;"><strong>Name:</strong> ${safeNameHtml}</p>`,
      `<p style="margin: 4px 0;"><strong>Email:</strong> ${safeEmailHtml}</p>`,
      `<p style="margin: 4px 0;"><strong>Subject:</strong> ${safeSubjectHtml}</p>`,
      '<hr style="margin: 16px 0; border: none; border-top: 1px solid #e5e7eb;" />',
      `<p style="margin: 0; white-space: normal;">${safeMessageHtml}</p>`,
      '</div>',
    ].join(''),
  };
}

export function buildVisitorResendPayload(
  visit: VisitorNotificationPayload,
  options?: { from?: string; to?: string }
): ResendEmailRequestBody {
  const from = sanitizeHeaderLine(options?.from || '') || DEFAULT_FROM_EMAIL;
  const to = sanitizeHeaderLine(options?.to || '') || DEFAULT_TO_EMAIL;
  const cleanPath = sanitizeHeaderLine(visit.path) || '/';
  const cleanReferrer = sanitizeHeaderLine(visit.referrer) || 'Direct';
  const cleanUserAgent = sanitizeHeaderLine(visit.userAgent) || 'Unknown';
  const cleanScreen = sanitizeHeaderLine(visit.screen) || 'Unknown';
  const cleanIpHash = sanitizeHeaderLine(visit.ipHash) || 'unknown';
  const cleanTime = sanitizeHeaderLine(visit.visitedAt);

  return {
    from,
    to: [to],
    subject: `[Portfolio Visit] New visitor on ${cleanPath}`,
    text: [
      'Someone visited your portfolio!',
      '',
      `Time: ${cleanTime}`,
      `Page: ${cleanPath}`,
      `Referrer: ${cleanReferrer}`,
      `Screen: ${cleanScreen}`,
      `Device / UA: ${cleanUserAgent}`,
      `Visitor ID: ${cleanIpHash}`,
    ].join('\n'),
    html: [
      '<div style="font-family: Arial, sans-serif; line-height: 1.6; color: #111827;">',
      '<h2 style="margin: 0 0 12px;">New Portfolio Visitor</h2>',
      `<p style="margin: 4px 0;"><strong>Time:</strong> ${escapeHtml(cleanTime)}</p>`,
      `<p style="margin: 4px 0;"><strong>Page:</strong> ${escapeHtml(cleanPath)}</p>`,
      `<p style="margin: 4px 0;"><strong>Referrer:</strong> ${escapeHtml(cleanReferrer)}</p>`,
      `<p style="margin: 4px 0;"><strong>Screen:</strong> ${escapeHtml(cleanScreen)}</p>`,
      `<p style="margin: 4px 0;"><strong>Device / UA:</strong> ${escapeHtml(cleanUserAgent)}</p>`,
      `<p style="margin: 4px 0;"><strong>Visitor ID:</strong> <code>${escapeHtml(cleanIpHash)}</code></p>`,
      '</div>',
    ].join(''),
  };
}

export function isResendConfigured(): boolean {
  return Boolean(process.env.RESEND_API_KEY?.trim());
}

async function postToResend(
  body: ResendEmailRequestBody,
  fetchImpl: typeof fetch = fetch
): Promise<EmailSendResult> {
  const apiKey = process.env.RESEND_API_KEY?.trim();
  if (!apiKey) {
    return { sent: false, skipped: true, reason: 'RESEND_API_KEY not configured' };
  }

  try {
    const response = await fetchImpl(RESEND_ENDPOINT, {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(EMAIL_TIMEOUT_MS),
    });

    if (!response.ok) {
      console.warn(`Resend notification failed with status ${response.status}.`);
      return { sent: false, reason: `HTTP ${response.status}` };
    }

    return { sent: true };
  } catch (error) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.warn(`Resend notification unavailable (${message}).`);
    return { sent: false, reason: 'Network or timeout error' };
  }
}

export async function sendContactNotification(
  payload: ContactPayload,
  fetchImpl: typeof fetch = fetch
): Promise<EmailSendResult> {
  const body = buildResendPayload(payload, {
    from: process.env.RESEND_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL,
  });

  return postToResend(body, fetchImpl);
}

export async function sendVisitorNotification(
  visit: VisitorNotificationPayload,
  fetchImpl: typeof fetch = fetch
): Promise<EmailSendResult> {
  const body = buildVisitorResendPayload(visit, {
    from: process.env.RESEND_FROM_EMAIL,
    to: process.env.CONTACT_TO_EMAIL,
  });

  return postToResend(body, fetchImpl);
}
