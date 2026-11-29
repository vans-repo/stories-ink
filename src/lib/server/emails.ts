/**
 * Emails sent through Resend. Copy follows the Stories Ink voice: warm, plain,
 * no urgency. The visitor acknowledgement must say the date is NOT booked yet.
 */
import { escapeHtml } from './forms';

export type Row = [label: string, value: string];

const wrap = (inner: string) => `<!doctype html><html><body style="margin:0;background:#FAF6F0;font-family:Arial,Helvetica,sans-serif;color:#1C1C1E">
<div style="max-width:560px;margin:0 auto;padding:32px 24px;line-height:1.6;font-size:16px">${inner}
<p style="margin-top:32px;font-size:13px;color:#4A4844">Stories Ink · A storytelling house for stories to be read, heard, shared and lived.</p>
</div></body></html>`;

const table = (rows: Row[]) =>
  `<table style="border-collapse:collapse;width:100%;margin:16px 0;font-size:15px">${rows
    .filter(([, v]) => v)
    .map(([k, v]) => `<tr><td style="padding:6px 12px 6px 0;vertical-align:top;color:#4A4844;white-space:nowrap">${escapeHtml(k)}</td><td style="padding:6px 0">${escapeHtml(v).replace(/\n/g, '<br>')}</td></tr>`)
    .join('')}</table>`;

const textTable = (rows: Row[]) => rows.filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join('\n');

const firstName = (name: string) => name.split(/\s+/)[0] || name;

/* ---------- Booking ---------- */

export function bookingAck(name: string, ref: string, rows: Row[]) {
  const n = escapeHtml(firstName(name));
  return {
    subject: `We've received your Stories Ink Live enquiry (${ref})`,
    html: wrap(`<p>Hello ${n},</p>
<p>Thank you for thinking of Stories Ink Live. Your enquiry has reached us.</p>
<p><strong>Your date isn't booked yet.</strong> We'll read what you've shared, check our availability and come back to you within two days with the details and a clear quote. Your booking is confirmed once we've both agreed.</p>
<p>Here's what you sent us:</p>${table(rows)}
<p>If anything changes in the meantime, just reply to this email.</p>
<p>Until then, there's a story waiting.<br>The Stories Ink family</p>
<p style="font-size:13px;color:#4A4844">Reference: ${escapeHtml(ref)}</p>`),
    text: `Hello ${firstName(name)},

Thank you for thinking of Stories Ink Live. Your enquiry has reached us.

Your date isn't booked yet. We'll read what you've shared, check our availability and come back to you within two days with the details and a clear quote. Your booking is confirmed once we've both agreed.

Here's what you sent us:
${textTable(rows)}

If anything changes in the meantime, just reply to this email.

Until then, there's a story waiting.
The Stories Ink family

Reference: ${ref}`,
  };
}

export function bookingTeam(ref: string, rows: Row[]) {
  return {
    subject: `New booking enquiry ${ref}: ${rows.find(([k]) => k === 'Event type')?.[1] ?? ''} · ${rows.find(([k]) => k === 'Name')?.[1] ?? ''}`,
    html: wrap(`<p><strong>New Stories Ink Live enquiry</strong> (${escapeHtml(ref)})</p>${table(rows)}<p>Reply to this email to answer them directly. It's logged in the enquiry sheet as <em>New</em>.</p>`),
    text: `New Stories Ink Live enquiry (${ref})\n\n${textTable(rows)}`,
  };
}

/* ---------- Partnership ---------- */

export function partnershipAck(name: string, ref: string, rows: Row[]) {
  const n = escapeHtml(firstName(name));
  return {
    subject: `Thank you for reaching out to Stories Ink (${ref})`,
    html: wrap(`<p>Hello ${n},</p>
<p>Thank you for wanting to build something with Stories Ink. Your message has reached us, and we'll be in touch within two days to talk it through.</p>
<p>Here's what you shared:</p>${table(rows)}
<p>If there's anything you'd like to add, just reply to this email.</p>
<p>Warmly,<br>The Stories Ink family</p>
<p style="font-size:13px;color:#4A4844">Reference: ${escapeHtml(ref)}</p>`),
    text: `Hello ${firstName(name)},

Thank you for wanting to build something with Stories Ink. Your message has reached us, and we'll be in touch within two days to talk it through.

Here's what you shared:
${textTable(rows)}

If there's anything you'd like to add, just reply to this email.

Warmly,
The Stories Ink family

Reference: ${ref}`,
  };
}

export function partnershipTeam(ref: string, rows: Row[]) {
  return {
    subject: `New partnership enquiry ${ref}: ${rows.find(([k]) => k === 'Organisation')?.[1] ?? ''}`,
    html: wrap(`<p><strong>New partnership enquiry</strong> (${escapeHtml(ref)})</p>${table(rows)}`),
    text: `New partnership enquiry (${ref})\n\n${textTable(rows)}`,
  };
}
