import { env } from './env';

export interface Mail {
  to: string | string[];
  subject: string;
  html: string;
  text: string;
  replyTo?: string | string[];
}

/** Sends via Resend. Returns false (never throws) if not configured or the send fails. */
export async function sendMail(mail: Mail): Promise<boolean> {
  if (!env.resendKey || !env.emailFrom) {
    console.warn('[resend] RESEND_API_KEY or EMAIL_FROM not set: email not sent:', mail.subject);
    return false;
  }
  try {
    const res = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: { Authorization: `Bearer ${env.resendKey}`, 'Content-Type': 'application/json' },
      body: JSON.stringify({
        from: env.emailFrom,
        to: mail.to,
        subject: mail.subject,
        html: mail.html,
        text: mail.text,
        ...(mail.replyTo && mail.replyTo.length ? { reply_to: mail.replyTo } : {}),
      }),
    });
    if (!res.ok) console.error('[resend] send failed', res.status, await res.text());
    return res.ok;
  } catch (err) {
    console.error('[resend] request failed', err);
    return false;
  }
}
