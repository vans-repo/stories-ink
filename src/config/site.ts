/**
 * Global site settings. Anything set to `null` is still to be confirmed by the
 * owner (tracked in OPEN_ITEMS.md). Components must hide a link or button whose
 * value is null instead of showing a guessed one.
 */
export const site = {
  name: 'Stories Ink',
  tagline: 'A storytelling house for stories to be read, heard, shared and lived.',
  promise:
    'Stories your child will want to return to — stories that make them feel, sing, respond, and belong.',
  pillars: ['Gather', 'Feel', 'Participate', 'Return', 'Belong'] as const,
  founder: 'Ahide Adum',

  contactEmail: null as string | null, // [C]
  /** International format, digits only, e.g. "234XXXXXXXXXX". Verified business number only. */
  whatsappNumber: null as string | null, // [C]
  whatsappChannelUrl: null as string | null, // [C]
  selarStoreUrl: null as string | null, // [C]
  social: {
    instagram: null as string | null, // [C] @wearestoriesink to be verified
    youtube: null as string | null, // [C]
  },
  emailProvider: {
    name: null as 'brevo' | 'mailerlite' | null, // [C] owner to choose
    newsletterFormId: null as string | null,
    freeStoryFormId: null as string | null,
  },
} as const;

/** Header navigation. The booking CTA is rendered separately as a button. */
export const mainNav = [
  { label: 'Stories', href: '/stories' },
  { label: 'Live', href: '/live' },
  { label: 'Studios', href: '/studios' },
  { label: 'Our Story', href: '/our-story' },
  { label: 'For Families', href: '/families' },
] as const;

export const bookingCta = { label: 'Book Stories Ink Live', href: '/live/book' } as const;

export const footerNav = [
  { label: 'Partnerships', href: '/partnerships' },
  { label: 'Contact', href: '/contact' },
  { label: 'FAQ', href: '/faq' },
  { label: 'Privacy', href: '/privacy' },
  { label: 'Terms', href: '/terms' },
  { label: 'Digital purchases', href: '/digital-purchases' },
] as const;

/** Builds a wa.me link with a pre-filled message, or null if no number is set. */
export function whatsappLink(message: string): string | null {
  if (!site.whatsappNumber) return null;
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`;
}
