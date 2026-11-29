import type { APIRoute } from 'astro';
import { ORG_TYPES } from '../../config/forms';
import { EMAIL_RE, clientIp, field, isBot, reference, respond } from '../../lib/server/forms';
import { verifyTurnstile } from '../../lib/server/turnstile';
import { sendMail } from '../../lib/server/resend';
import { appendRow } from '../../lib/server/sheets';
import { partnershipAck, partnershipTeam, type Row } from '../../lib/server/emails';
import { env } from '../../lib/server/env';
import { site } from '../../config/site';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const fd = await request.formData();
  if (isBot(fd)) return respond(request, { ok: true, message: 'Thank you.' });

  const v = {
    name: field(fd, 'name', 120),
    email: field(fd, 'email', 200),
    phone: field(fd, 'phone', 40),
    organisation: field(fd, 'organisation', 160),
    orgType: field(fd, 'orgType', 60),
    timeline: field(fd, 'timeline', 120),
    message: field(fd, 'message', 3000),
  };
  const errors: Record<string, string> = {};
  if (!v.name) errors.name = 'Please tell us your name.';
  if (!EMAIL_RE.test(v.email)) errors.email = 'Please check your email address.';
  if (!v.organisation) errors.organisation = 'Please tell us your organisation.';
  if (v.orgType && !(ORG_TYPES as readonly string[]).includes(v.orgType)) errors.orgType = 'Please choose an option.';
  if (!v.message) errors.message = 'Please tell us a little about what you have in mind.';
  if (Object.keys(errors).length) return respond(request, { ok: false, message: 'A few details need another look.', errors });

  if (!(await verifyTurnstile(field(fd, 'cf-turnstile-response', 4096), clientIp(request)))) {
    return respond(request, { ok: false, message: "We couldn't confirm you're not a robot. Please try again." }, 403);
  }

  const ref = reference('SP');
  const rows: Row[] = [
    ['Name', v.name], ['Email', v.email], ['Phone', v.phone], ['Organisation', v.organisation],
    ['Type', v.orgType], ['Timeline', v.timeline], ['Message', v.message],
  ];
  const [logged, notified] = await Promise.all([
    appendRow('Partnerships', [new Date().toISOString(), ref, v.name, v.email, v.phone, v.organisation, v.orgType, v.timeline, v.message, 'New', '']),
    env.teamEmails.length ? sendMail({ to: env.teamEmails, replyTo: v.email, ...partnershipTeam(ref, rows) }) : Promise.resolve(false),
  ]);
  if (!logged && !notified) {
    console.error('[partnership] enquiry could not be delivered anywhere', ref);
    return respond(request, { ok: false, message: "Sorry, your message didn't go through on our side. Please try again in a little while, or reach us by email." }, 503);
  }
  await sendMail({ to: v.email, replyTo: [site.contactEmail, site.altEmail].filter((e): e is string => Boolean(e)), ...partnershipAck(v.name, ref, rows) });
  return respond(request, { ok: true, ref, message: 'Thank you. Your message has reached us.' }, 200, '/partnerships/thanks');
};
