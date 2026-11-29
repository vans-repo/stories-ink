// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// The final domain is still to be confirmed (see OPEN_ITEMS.md).
// Set SITE_URL in Vercel once it is known.
const site = process.env.SITE_URL ?? 'https://stories-ink.vercel.app';

export default defineConfig({
  site,
  // Pages stay static; only /api/* routes (prerender = false) run as Vercel functions.
  output: 'static',
  adapter: vercel(),
  integrations: [sitemap({ filter: (page) => !page.includes('/api/') })],
  vite: { plugins: [tailwindcss()] },
});
