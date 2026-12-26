import type { IncomingMessage, ServerResponse } from 'node:http';

const LEAD_RECIPIENT = 'jaheddetails@gmail.com';

interface LeadRequest extends IncomingMessage {
  body?: unknown;
}

interface LeadResponse extends ServerResponse {
  status(code: number): LeadResponse;
  json(body: Record<string, string | boolean>): LeadResponse;
}

interface LeadPayload {
  mode?: unknown;
  name?: unknown;
  email?: unknown;
  website?: unknown;
  businessType?: unknown;
  message?: unknown;
  companyWebsite?: unknown;
}

const requestHistory = new Map<string, number[]>();
const RATE_WINDOW_MS = 10 * 60 * 1000;
const MAX_REQUESTS_PER_WINDOW = 4;

function asText(value: unknown): string {
  return typeof value === 'string' ? value.trim() : '';
}

function payloadOf(request: LeadRequest): LeadPayload {
  if (typeof request.body === 'string') {
    try {
      return JSON.parse(request.body) as LeadPayload;
    } catch {
      return {};
    }
  }
  return request.body && typeof request.body === 'object'
    ? (request.body as LeadPayload)
    : {};
}

function isRateLimited(request: LeadRequest): boolean {
  const forwarded = request.headers['x-forwarded-for'];
  const forwardedIp = Array.isArray(forwarded) ? forwarded[0] : forwarded?.split(',')[0];
  const key = (forwardedIp || request.socket.remoteAddress || 'unknown').trim();
  const now = Date.now();
  const recent = (requestHistory.get(key) ?? []).filter((time) => now - time < RATE_WINDOW_MS);

  if (recent.length >= MAX_REQUESTS_PER_WINDOW) {
    requestHistory.set(key, recent);
    return true;
  }

  recent.push(now);
  requestHistory.set(key, recent);
  return false;
}

function validWebsite(value: string): boolean {
  if (!value) return false;
  try {
    const url = new URL(value.startsWith('http') ? value : `https://${value}`);
    return url.protocol === 'http:' || url.protocol === 'https:';
  } catch {
    return false;
  }
}

export default async function handler(request: LeadRequest, response: LeadResponse) {
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'Method not allowed.' });
  }

  if (isRateLimited(request)) {
    return response.status(429).json({ error: 'Too many requests. Please try again later.' });
  }

  const payload = payloadOf(request);
  if (asText(payload.companyWebsite)) {
    return response.status(202).json({ success: true });
  }

  const mode = payload.mode === 'audit' ? 'audit' : payload.mode === 'contact' ? 'contact' : '';
  const name = asText(payload.name).replace(/[\r\n]+/g, ' ').slice(0, 100);
  const email = asText(payload.email).slice(0, 254);
  const website = asText(payload.website).slice(0, 2048);
  const businessType = asText(payload.businessType).slice(0, 120);
  const message = asText(payload.message).slice(0, 5000);

  if (!mode || name.length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return response.status(400).json({ error: 'Enter a valid name and email address.' });
  }
  if (mode === 'audit' && !validWebsite(website)) {
    return response.status(400).json({ error: 'Enter a valid website URL for the audit.' });
  }
  if ((mode === 'contact' && message.length < 10) || message.length > 5000) {
    return response.status(400).json({ error: 'Please add a message of 10 to 5,000 characters.' });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const from = process.env.RESEND_FROM_EMAIL;
  if (!apiKey || !from) {
    return response.status(503).json({
      error: 'The enquiry form is not configured yet. Please email Jahed directly.',
    });
  }

  const subject = mode === 'audit' ? `Free SEO audit request: ${website}` : `Website enquiry from ${name}`;
  const text = [
    mode === 'audit' ? 'Free SEO audit request' : 'Website enquiry',
    `Name: ${name}`,
    `Email: ${email}`,
    `Website: ${website || 'Not provided'}`,
    `Business type: ${businessType || 'Not provided'}`,
    '',
    'Message:',
    message || 'Not provided',
  ].join('\n');

  try {
    const emailResponse = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from,
        to: [LEAD_RECIPIENT],
        reply_to: email,
        subject,
        text,
      }),
      signal: AbortSignal.timeout(10000),
    });

    if (!emailResponse.ok) {
      return response.status(502).json({
        error: 'Your message could not be sent right now. Please email Jahed directly.',
      });
    }

    return response.status(200).json({ success: true });
  } catch {
    return response.status(502).json({
      error: 'Your message could not be sent right now. Please email Jahed directly.',
    });
  }
}