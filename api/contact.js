import { Resend } from 'resend';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;
const DEFAULT_RECIPIENT_EMAIL = 'mahimhussain444@gmail.com';

// In-memory rate-limit bucket per serverless instance
const ipRequests = new Map();

function getClientIp(req) {
  const forwarded = req.headers['x-forwarded-for'];
  if (typeof forwarded === 'string' && forwarded.length > 0) {
    return forwarded.split(',')[0].trim();
  }
  return req.socket?.remoteAddress || 'unknown';
}

function isRateLimited(ip) {
  const now = Date.now();
  const timestamps = (ipRequests.get(ip) || []).filter(
    (ts) => now - ts < RATE_LIMIT_WINDOW_MS
  );
  if (timestamps.length >= RATE_LIMIT_MAX_REQUESTS) {
    ipRequests.set(ip, timestamps);
    return true;
  }
  timestamps.push(now);
  ipRequests.set(ip, timestamps);
  return false;
}

function escapeHtml(input) {
  return String(input)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ ok: false, error: 'Method not allowed.' });
  }

  const ip = getClientIp(req);
  if (isRateLimited(ip)) {
    return res.status(429).json({
      ok: false,
      error: 'Too many requests. Please wait 15 minutes before sending again.',
    });
  }

  let body = req.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch {
      return res.status(400).json({ ok: false, error: 'Invalid JSON payload.' });
    }
  }

  if (!body || typeof body !== 'object') {
    return res.status(400).json({ ok: false, error: 'Request body is required.' });
  }

  // Honeypot spam protection
  if (typeof body.company_website === 'string' && body.company_website.trim() !== '') {
    return res.status(400).json({ ok: false, error: 'Submission rejected by spam filter.' });
  }

  const name = typeof body.name === 'string' ? body.name.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const subject = typeof body.subject === 'string' ? body.subject.trim() : '';
  const message = typeof body.message === 'string' ? body.message.trim() : '';

  if (name.length < 2 || name.length > 100) {
    return res.status(400).json({
      ok: false,
      error: 'Name must be between 2 and 100 characters.',
    });
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    return res.status(400).json({
      ok: false,
      error: 'Please provide a valid email address.',
    });
  }

  if (subject.length < 3 || subject.length > 160) {
    return res.status(400).json({
      ok: false,
      error: 'Subject must be between 3 and 160 characters.',
    });
  }

  if (message.length < 10 || message.length > 4000) {
    return res.status(400).json({
      ok: false,
      error: 'Message must be between 10 and 4000 characters.',
    });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const toEmail = process.env.CONTACT_TO_EMAIL || DEFAULT_RECIPIENT_EMAIL;
  const fromEmail = process.env.CONTACT_FROM_EMAIL || 'onboarding@resend.dev';

  if (!apiKey) {
    return res.status(503).json({
      ok: false,
      error:
        'Email delivery is not configured yet: add RESEND_API_KEY to .env (local) or Vercel Environment Variables.',
    });
  }

  try {
    const resend = new Resend(apiKey);

    const safeName = escapeHtml(name);
    const safeEmail = escapeHtml(email);
    const safeSubject = escapeHtml(subject);
    const safeMessage = escapeHtml(message).replace(/\n/g, '<br />');

    const { data, error } = await resend.emails.send({
      from: `MAHIM_MIR Portfolio <${fromEmail}>`,
      to: [toEmail],
      replyTo: email,
      subject: `[MAHIM_MIR Portfolio] ${subject}`,
      text: `Name: ${name}\nEmail: ${email}\nSubject: ${subject}\n\n${message}`,
      html: `
        <div style="font-family:monospace;background:#080907;color:#F5F5F0;padding:24px;border:1px solid #C6F36B;">
          <p style="color:#C6F36B;margin:0 0 12px 0;">NEW PORTFOLIO TRANSMISSION // MAHIM_MIR</p>
          <p><strong>Name:</strong> ${safeName}</p>
          <p><strong>Email:</strong> ${safeEmail}</p>
          <p><strong>Subject:</strong> ${safeSubject}</p>
          <hr style="border:none;border-top:1px solid rgba(198,243,107,0.2);margin:16px 0;" />
          <p style="line-height:1.6;">${safeMessage}</p>
        </div>
      `,
    });

    if (error) {
      return res.status(502).json({
        ok: false,
        error: error.message || 'Resend rejected the email transmission.',
      });
    }

    return res.status(200).json({
      ok: true,
      id: data?.id || null,
    });
  } catch {
    return res.status(500).json({
      ok: false,
      error: 'Internal server error while sending message.',
    });
  }
}
