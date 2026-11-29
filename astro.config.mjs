// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import sitemap from '@astrojs/sitemap';
import vercel from '@astrojs/vercel';

// The final domain is still to be confirmed (see OPEN_ITEMS.md). Set SITE_URL in
// Vercel once it is known; until then Vercel's own production address is used.
const site =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : 'http://localhost:4321');

export default defineConfig({
  site,
  // Pages stay static; only /api/* routes (prerender = false) run as Vercel functions.
  output: 'static',
  adapter: vercel({
    webAnalytics: { enabled: true },
  }),
  integrations: [sitemap({ filter: (page) => !page.includes('/api/') })],
  vite: { plugins: [tailwindcss()] },
});
