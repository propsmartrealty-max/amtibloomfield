/**
 * Cloudflare Pages Function — POST /api/enquiry
 * Sends Amit Bloomfield lead enquiries directly to propsmartrealty@gmail.com
 * using the Cloudflare Email Sending REST API with a least-privilege
 * scoped API token (env.CF_API_TOKEN) and account ID (env.CF_ACCOUNT_ID).
 */

const FROM_EMAIL = 'enquiries@amitbloomfield.in';
const FROM_NAME = 'Amit Bloomfield Website';
const TO_EMAIL = 'propsmartrealty@gmail.com';

const escapeHtml = (value = '') =>
  String(value).replace(/[&<>"']/g, (ch) =>
    ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[ch])
  );

const json = (body, status = 200) =>
  new Response(JSON.stringify(body), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
    },
  });

export async function onRequestPost(context) {
  const { request, env } = context;

  let data;
  try {
    data = await request.json();
  } catch {
    return json({ ok: false, error: 'Invalid JSON payload.' }, 400);
  }

  /* 1. Server-side honeypot anti-spam check */
  if (String(data.companyWebsite || '').trim() !== '') {
    return json({ ok: true, filtered: true }, 200);
  }

  /* 2. Sanitize & validate fields */
  const name = String(data.name || '').trim().slice(0, 120);
  const phone = String(data.phone || '').trim().slice(0, 20);
  const email = String(data.email || '').trim().slice(0, 120);
  const unit = String(data.unit || '3 BHK Residences').trim().slice(0, 60);
  const visitDate = String(data.visitDate || '').trim().slice(0, 32);
  const notes = String(data.notes || '').trim().slice(0, 400);
  const source = String(data.source || 'Website Enquiry Form').trim().slice(0, 80);

  if (!name || name.length < 2) {
    return json({ ok: false, error: 'Please provide your full name.' }, 400);
  }
  if (!/^[+0-9\s\-]{10,15}$/.test(phone)) {
    return json({ ok: false, error: 'Please provide a valid mobile number.' }, 400);
  }
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return json({ ok: false, error: 'Please provide a valid email address.' }, 400);
  }

  if (!env.CF_ACCOUNT_ID || !env.CF_API_TOKEN) {
    return json({ ok: false, error: 'Email service credentials are not configured.' }, 500);
  }

  const submittedAt = new Date().toISOString();
  const subject = `New Lead: Amit Bloomfield — ${unit} (${name})`;

  const textBody = [
    'New Amit Bloomfield Website Enquiry',
    '-----------------------------------',
    `Source: ${source}`,
    `Name: ${name}`,
    `Phone: ${phone}`,
    `Email: ${email || 'Not provided'}`,
    `Configuration: ${unit}`,
    `Preferred Visit Date: ${visitDate || 'Not specified'}`,
    `Notes: ${notes || 'None'}`,
    `Submitted: ${submittedAt}`,
    '',
    'Project: Amit Bloomfield, Ambegaon Budruk, Pune (MahaRERA P52100005644)',
  ].join('\n');

  const htmlBody = `
    <div style="font-family:Arial,Helvetica,sans-serif;max-width:600px;margin:0 auto;background:#f7f4ef;padding:24px;color:#13201b;border:1px solid #e6dfd3;">
      <p style="margin:0 0 6px;font-size:11px;letter-spacing:2px;text-transform:uppercase;color:#b8925a;">Amit Bloomfield · Ambegaon Budruk, Pune</p>
      <h2 style="margin:0 0 18px;font-weight:500;color:#13201b;">New Website Enquiry</h2>
      <table style="width:100%;border-collapse:collapse;background:#ffffff;border:1px solid #e6dfd3;">
        <tr><td style="padding:10px 14px;border-bottom:1px solid #efeae1;color:#56605a;width:36%;">Source</td><td style="padding:10px 14px;border-bottom:1px solid #efeae1;"><strong>${escapeHtml(source)}</strong></td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #efeae1;color:#56605a;">Full Name</td><td style="padding:10px 14px;border-bottom:1px solid #efeae1;"><strong>${escapeHtml(name)}</strong></td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #efeae1;color:#56605a;">Mobile Number</td><td style="padding:10px 14px;border-bottom:1px solid #efeae1;"><a href="tel:${escapeHtml(phone)}" style="color:#13201b;font-weight:600;">${escapeHtml(phone)}</a></td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #efeae1;color:#56605a;">Email</td><td style="padding:10px 14px;border-bottom:1px solid #efeae1;">${escapeHtml(email || 'Not provided')}</td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #efeae1;color:#56605a;">Configuration</td><td style="padding:10px 14px;border-bottom:1px solid #efeae1;"><strong>${escapeHtml(unit)}</strong></td></tr>
        <tr><td style="padding:10px 14px;border-bottom:1px solid #efeae1;color:#56605a;">Preferred Visit Date</td><td style="padding:10px 14px;border-bottom:1px solid #efeae1;">${escapeHtml(visitDate || 'Not specified')}</td></tr>
        <tr><td style="padding:10px 14px;color:#56605a;">Notes</td><td style="padding:10px 14px;">${escapeHtml(notes || 'None')}</td></tr>
      </table>
      <p style="margin:16px 0 0;font-size:11px;color:#56605a;">MahaRERA P52100005644 · Delivered via Cloudflare Email Service · ${escapeHtml(submittedAt)}</p>
    </div>
  `.trim();

  const message = {
    to: [TO_EMAIL],
    from: { address: FROM_EMAIL, name: FROM_NAME },
    subject,
    text: textBody,
    html: htmlBody,
  };

  if (email) {
    message.reply_to = email;
  }

  try {
    const response = await fetch(
      `https://api.cloudflare.com/client/v4/accounts/${env.CF_ACCOUNT_ID}/email/sending/send`,
      {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${env.CF_API_TOKEN}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(message),
      }
    );

    const payload = await response.json().catch(() => null);
    if (!response.ok || !payload?.success) {
      const apiError = payload?.errors?.[0]?.message || 'Unable to send email right now.';
      return json({ ok: false, error: apiError }, 502);
    }

    return json({ ok: true, messageId: payload?.result?.message_id ?? null });
  } catch (err) {
    return json(
      { ok: false, error: err?.message || 'Unable to send email right now.' },
      502
    );
  }
}

export function onRequestGet() {
  return json({ ok: false, error: 'Method not allowed. Use POST.' }, 405);
}
