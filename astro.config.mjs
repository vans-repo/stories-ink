// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';

// The final domain is still to be confirmed (see OPEN_ITEMS.md).
// Set SITE_URL in Vercel once it is known.
const site = process.env.SITE_URL ?? 'https://stories-ink.vercel.app';

export default defineConfig({
  site,
  integrations: [sitemap()],
  vite: { plugins: [tailwindcss()] },
});
