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
  /** R.C's full name (confirmed 29 Nov 2026). House style is still "R.C". */
  rcFullName: 'Wishimilli Rajastanlatu Cyprian Orrevetanege',
  /** Flip to true once Privacy, Terms and Digital purchases have been reviewed (NDPA 2023). Hides the draft notice. */
  legalReviewed: false,
  legalUpdated: '29 November 2026',

  contactEmail: 'wearestoriesinc@gmail.com' as string | null,
  /** Second inbox people can also reply to (used as an extra Reply-To on acknowledgement emails). */
  altEmail: 'wearestoriesink@gmail.com' as string | null,
  /** International format, digits only, e.g. "234XXXXXXXXXX". Verified business number only. */
  whatsappNumber: '2348058517362' as string | null,
  whatsappChannelUrl: null as string | null, // [C]
  selarStoreUrl: 'https://selar.com/storiesinkbooks' as string | null,
  /** Free guide for parents in the Selar shop (₦0). Replaced Lami as the free offer. */
  freeOffer: { title: 'Story Time', url: 'https://selar.com/storytimeguide' } as { title: string; url: string } | null,
  social: {
    instagram: 'https://www.instagram.com/wearestoriesink/' as string | null,
    youtube: 'https://www.youtube.com/@storiesink' as string | null,
  },
  // Email list: Kit. API key and form IDs are server-side env vars (see .env.example).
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
