import type { APIRoute } from 'astro';
import { EMAIL_RE, clientIp, field, isBot, respond } from '../../lib/server/forms';
import { verifyTurnstile } from '../../lib/server/turnstile';
import { kitSubscribe } from '../../lib/server/kit';

export const prerender = false;

/** Email list sign-ups (newsletter and the free story). Asks for an email and an optional first name only. */
export const POST: APIRoute = async ({ request }) => {
  const fd = await request.formData();
  if (isBot(fd)) return respond(request, { ok: true, message: 'Thank you.' });

  const list = field(fd, 'list', 20) === 'free-story' ? 'free-story' : 'newsletter';
  const email = field(fd, 'email', 200);
  const firstName = field(fd, 'firstName', 60);
  if (!EMAIL_RE.test(email)) {
    return respond(request, { ok: false, message: 'Please check your email address.', errors: { email: 'Please check your email address.' } });
  }
  if (field(fd, 'consent', 10) !== 'yes') {
    return respond(request, { ok: false, message: 'Please tick the box so we can send you emails.', errors: { consent: 'Please tick the box so we can send you emails.' } });
  }
  if (!(await verifyTurnstile(field(fd, 'cf-turnstile-response', 4096), clientIp(request)))) {
    return respond(request, { ok: false, message: "We couldn't confirm you're not a robot. Please try again." }, 403);
  }

  const referrer = request.headers.get('referer') ?? '';
  const ok = await kitSubscribe(list, email, firstName, referrer);
  if (!ok) {
    return respond(request, { ok: false, message: "Sorry, that didn't go through on our side. Please try again in a little while." }, 503);
  }
  return respond(request, {
    ok: true,
    message:
      list === 'free-story'
        ? "It's on its way. Check your inbox in the next few minutes (and your spam or promotions folder, just in case)."
        : "You're in. Look out for a little more story in your inbox soon.",
  }, 200, list === 'free-story' ? '/families/thanks' : '/thanks');
};
