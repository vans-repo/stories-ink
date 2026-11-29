import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { AGE_RANGES, AUDIENCE_SIZES, CONTACT_PREFS, EVENT_TYPES } from '../../config/forms';
import { EMAIL_RE, clientIp, field, isBot, reference, respond } from '../../lib/server/forms';
import { verifyTurnstile } from '../../lib/server/turnstile';
import { sendMail } from '../../lib/server/resend';
import { appendRow } from '../../lib/server/sheets';
import { bookingAck, bookingTeam, type Row } from '../../lib/server/emails';
import { env } from '../../lib/server/env';
import { site } from '../../config/site';

export const prerender = false;

export const POST: APIRoute = async ({ request }) => {
  const fd = await request.formData();
  if (isBot(fd)) return respond(request, { ok: true, message: 'Thank you.' }); // quietly drop

  const experiences = await getCollection('experiences', ({ data }) => data.published);
  const v = {
    name: field(fd, 'name', 120),
    email: field(fd, 'email', 200),
    phone: field(fd, 'phone', 40),
    organisation: field(fd, 'organisation', 160),
    eventType: field(fd, 'eventType', 60),
    date: field(fd, 'date', 40),
    location: field(fd, 'location', 160),
    audienceSize: field(fd, 'audienceSize', 40),
    ageRange: fd.getAll('ageRange').filter((a): a is string => typeof a === 'string' && (AGE_RANGES as readonly string[]).includes(a)),
    experience: field(fd, 'experience', 60),
    details: field(fd, 'details', 3000),
    contactPref: field(fd, 'contactPref', 30),
  };

  const errors: Record<string, string> = {};
  if (!v.name) errors.name = 'Please tell us your name.';
  if (!EMAIL_RE.test(v.email)) errors.email = 'Please check your email address.';
  if (!(EVENT_TYPES as readonly string[]).includes(v.eventType)) errors.eventType = 'Please choose the kind of event.';
  if (!v.location) errors.location = 'Please tell us where it will be.';
  if (v.audienceSize && !(AUDIENCE_SIZES as readonly string[]).includes(v.audienceSize)) errors.audienceSize = 'Please choose a group size.';
  if (v.contactPref && !(CONTACT_PREFS as readonly string[]).includes(v.contactPref)) errors.contactPref = 'Please choose how to reach you.';
  if ((v.contactPref === 'Phone call' || v.contactPref === 'WhatsApp') && !v.phone) errors.phone = 'Please add a phone number so we can reach you that way.';
  if (Object.keys(errors).length) return respond(request, { ok: false, message: 'A few details need another look.', errors });

  if (!(await verifyTurnstile(field(fd, 'cf-turnstile-response', 4096), clientIp(request)))) {
    return respond(request, { ok: false, message: "We couldn't confirm you're not a robot. Please try again." }, 403);
  }

  const ref = reference('SI');
  const experienceTitle = experiences.find((e) => e.id === v.experience)?.data.title ?? (v.experience ? 'Not sure yet' : '');
  const rows: Row[] = [
    ['Name', v.name], ['Email', v.email], ['Phone', v.phone], ['Organisation', v.organisation],
    ['Event type', v.eventType], ['Date', v.date || 'Flexible / not set'], ['Location', v.location],
    ['Group size', v.audienceSize], ['Ages', v.ageRange.join(', ')], ['Experience', experienceTitle],
    ['Contact by', v.contactPref], ['Details', v.details],
  ];

  const now = new Date().toISOString();
  const [logged, notified] = await Promise.all([
    appendRow('Bookings', [now, ref, v.name, v.email, v.phone, v.organisation, v.eventType, v.date, v.location, v.audienceSize, v.ageRange.join(', '), experienceTitle, v.contactPref, v.details, 'New', '']),
    env.teamEmails.length ? sendMail({ to: env.teamEmails, replyTo: v.email, ...bookingTeam(ref, rows) }) : Promise.resolve(false),
  ]);

  // Never pretend an enquiry was received if it reached no one.
  if (!logged && !notified) {
    console.error('[booking] enquiry could not be delivered anywhere', ref);
    return respond(request, { ok: false, message: "Sorry, your enquiry didn't go through on our side. Please try again in a little while, or reach us on WhatsApp or email." }, 503);
  }

  await sendMail({ to: v.email, replyTo: [site.contactEmail, site.altEmail].filter((e): e is string => Boolean(e)), ...bookingAck(v.name, ref, rows) });
  return respond(request, { ok: true, ref, message: 'Thank you. Your enquiry has reached us.' }, 200, '/live/book/thanks');
};
