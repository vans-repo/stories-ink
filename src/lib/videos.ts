import { getCollection, type CollectionEntry } from 'astro:content';
export type Video = CollectionEntry<'videos'>;
export async function getVideos(series?: Video['data']['series']): Promise<Video[]> {
  return getCollection('videos', ({ data }) => data.published && (!series || data.series === series));
}
