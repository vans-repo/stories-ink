import { env } from './env';

/**
 * Kit API v4 (https://api.kit.com/v4, header X-Kit-Api-Key), following Kit's own
 * WordPress/PHP libraries: upsert the subscriber, then add them to a form.
 * The welcome sequence (and the free-story delivery email) is started by a Kit
 * automation on "joins form", not by this code. See docs/PHASE3_SETUP.md.
 */
const BASE = 'https://api.kit.com/v4';

export type KitList = 'newsletter' | 'free-story';

export async function kitSubscribe(list: KitList, email: string, firstName: string, referrer: string): Promise<boolean> {
  const key = env.kitKey;
  const formId = list === 'free-story' ? env.kitFreeStoryForm : env.kitNewsletterForm;
  if (!key || !formId) {
    console.warn(`[kit] KIT_API_KEY or form ID for "${list}" not set: subscriber not added`);
    return false;
  }
  const headers = { 'X-Kit-Api-Key': key, 'Content-Type': 'application/json', Accept: 'application/json' };
  try {
    const sub = await fetch(`${BASE}/subscribers`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email_address: email, ...(firstName ? { first_name: firstName } : {}) }),
    });
    if (!sub.ok) {
      console.error('[kit] create subscriber failed', sub.status, await sub.text());
      return false;
    }
    const add = await fetch(`${BASE}/forms/${formId}/subscribers`, {
      method: 'POST',
      headers,
      body: JSON.stringify({ email_address: email, referrer }),
    });
    if (!add.ok) console.error('[kit] add to form failed', add.status, await add.text());
    return add.ok;
  } catch (err) {
    console.error('[kit] request failed', err);
    return false;
  }
}
