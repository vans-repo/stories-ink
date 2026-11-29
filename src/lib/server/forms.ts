/** Shared helpers for the /api form endpoints. */

export const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function field(fd: FormData, name: string, max = 200): string {
  const v = fd.get(name);
  return typeof v === 'string' ? v.trim().slice(0, max) : '';
}

/** Honeypot: a hidden "website" field real people never fill in. */
export const isBot = (fd: FormData) => field(fd, 'website') !== '';

export function reference(prefix: string): string {
  const d = new Date();
  const ymd = d.toISOString().slice(2, 10).replace(/-/g, '');
  const rand = Math.random().toString(36).slice(2, 6).toUpperCase();
  return `${prefix}-${ymd}-${rand}`;
}

export const escapeHtml = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

export interface Result {
  ok: boolean;
  message: string;
  errors?: Record<string, string>;
  ref?: string;
}

/**
 * fetch() callers get JSON. A plain HTML form post (no JS) is redirected to a
 * static thank-you page on success, or to /form-error otherwise.
 */
export function respond(request: Request, result: Result, status = result.ok ? 200 : 400, successPath = '/thanks'): Response {
  const wantsJson = (request.headers.get('accept') ?? '').includes('application/json');
  if (wantsJson) {
    return new Response(JSON.stringify(result), { status, headers: { 'Content-Type': 'application/json' } });
  }
  return Response.redirect(new URL(result.ok ? successPath : '/form-error', request.url).toString(), 303);
}

export const clientIp = (request: Request) =>
  request.headers.get('x-real-ip') ?? request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ?? null;
