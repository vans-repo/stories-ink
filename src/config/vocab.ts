/* Shared vocabulary from the Stories Ink brand reference. */

export const AGE_BANDS = ['0-3', '4-5', '6-8', '9-12'] as const;

export const TOPICS = [
  'morality',
  'steam',
  'literacy',
  'emotional-awareness',
  'community',
  'rhythm-and-rhyme',
  'arithmetic',
  'financial-literacy',
  'general-fiction',
  'nature',
] as const;

export const TOPIC_LABELS: Record<(typeof TOPICS)[number], string> = {
  morality: 'Morality',
  steam: 'STEAM',
  literacy: 'Literacy: reading, writing & comprehension',
  'emotional-awareness': 'Emotional awareness',
  community: 'Community & communal living',
  'rhythm-and-rhyme': 'Rhythm & rhyme',
  arithmetic: 'Arithmetic',
  'financial-literacy': 'Financial literacy & enterprise',
  'general-fiction': 'General fiction',
  nature: 'Nature',
};

export const LANGUAGES = ['en', 'yo', 'ig', 'ha', 'fr', 'ar', 'sw'] as const;

export const LANGUAGE_LABELS: Record<(typeof LANGUAGES)[number], { name: string; native: string; dir: 'ltr' | 'rtl' }> = {
  en: { name: 'English', native: 'English', dir: 'ltr' },
  yo: { name: 'Yorùbá', native: 'Yorùbá', dir: 'ltr' },
  ig: { name: 'Igbo', native: 'Igbo', dir: 'ltr' },
  ha: { name: 'Hausa', native: 'Hausa', dir: 'ltr' },
  fr: { name: 'French', native: 'Français', dir: 'ltr' },
  ar: { name: 'Arabic', native: 'العربية', dir: 'rtl' },
  sw: { name: 'Swahili', native: 'Kiswahili', dir: 'ltr' },
};

export const FORMATS = ['ebook', 'print', 'audio', 'read-along'] as const;

export type AgeBand = (typeof AGE_BANDS)[number];
export type Topic = (typeof TOPICS)[number];
export type Language = (typeof LANGUAGES)[number];
