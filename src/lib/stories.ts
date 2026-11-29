import { getCollection, type CollectionEntry } from 'astro:content';
import { LANGUAGE_LABELS, TOPIC_LABELS, type AgeBand, type Language } from '../config/vocab';

export type Story = CollectionEntry<'stories'>;
export type Edition = Story['data']['editions'][number];

export async function getStories(): Promise<Story[]> {
  const all = await getCollection('stories', ({ data }) => data.published);
  // Featured first, then newest, then alphabetical.
  return all.sort(
    (a, b) =>
      Number(b.data.featured) - Number(a.data.featured) ||
      (b.data.publishedAt?.getTime() ?? 0) - (a.data.publishedAt?.getTime() ?? 0) ||
      a.data.title.localeCompare(b.data.title),
  );
}

export const ageLabel = (band: AgeBand) => `Ages ${band.replace('-', '–')}`;
export const topicLabel = (t: Story['data']['topics'][number]) => TOPIC_LABELS[t];
export const languageOf = (l: Language) => LANGUAGE_LABELS[l];

export const isFreeStory = (s: Story) => s.data.access !== 'buy';

/** Languages listed for a story, in the house order (en, yo, ig, ha, fr, ar, sw). */
export function storyLanguages(s: Story): Language[] {
  const order = Object.keys(LANGUAGE_LABELS) as Language[];
  return order.filter((l) => s.data.editions.some((e) => e.language === l));
}

export type EditionState =
  | { kind: 'buy'; href: string }
  | { kind: 'free'; href: string | null }
  | { kind: 'soon' };

/** A Buy button only for an edition with a verified Selar URL; otherwise "Coming soon". */
export function editionState(e: Edition): EditionState {
  if (!e.available) return { kind: 'soon' };
  if (e.isFree) return { kind: 'free', href: e.selarUrl };
  if (e.selarUrl) return { kind: 'buy', href: e.selarUrl };
  return { kind: 'soon' };
}

const ngn = new Intl.NumberFormat('en-NG', { style: 'currency', currency: 'NGN', maximumFractionDigits: 0 });
const usd = new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' });

/** "₦3,500 · $2.99" from verified prices only; null when nothing is confirmed. */
export function formatPrice(e: Edition): string | null {
  const parts: string[] = [];
  if (e.price.NGN != null) parts.push(ngn.format(e.price.NGN));
  if (e.price.USD != null) parts.push(usd.format(e.price.USD));
  return parts.length ? parts.join(' · ') : null;
}

/** Same age band or a shared topic, closest matches first. */
export function relatedStories(current: Story, all: Story[], limit = 3): Story[] {
  return all
    .filter((s) => s.id !== current.id)
    .map((s) => ({
      s,
      score:
        (s.data.ageBand === current.data.ageBand ? 2 : 0) +
        s.data.topics.filter((t) => current.data.topics.includes(t)).length +
        (s.data.season && s.data.season === current.data.season ? 1 : 0),
    }))
    .filter(({ score }) => score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(({ s }) => s);
}

/** Placeholder cover colours per age band until real covers arrive. */
export const bandCover: Record<AgeBand, string> = {
  '0-3': 'bg-rc-yellow text-ink',
  '4-5': 'bg-harmattan text-ink',
  '6-8': 'bg-laterite-dark text-paper',
  '9-12': 'bg-palm text-paper',
};
