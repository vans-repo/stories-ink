import { env } from './env';

/** Verifies a Cloudflare Turnstile token. Skipped (allowed) only when no secret is configured. */
export async function verifyTurnstile(token: string | null, ip: string | null): Promise<boolean> {
  const secret = env.turnstileSecret;
  if (!secret) {
    console.warn('[turnstile] TURNSTILE_SECRET_KEY not set: spam check skipped');
    return true;
  }
  if (!token) return false;
  const body = new URLSearchParams({ secret, response: token });
  if (ip) body.set('remoteip', ip);
  try {
    const res = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', { method: 'POST', body });
    const data = (await res.json()) as { success?: boolean };
    return data.success === true;
  } catch (err) {
    console.error('[turnstile] verification request failed', err);
    return false;
  }
}
