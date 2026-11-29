import type { APIRoute } from 'astro';
import { indexingAllowed } from '../lib/seo';

export const GET: APIRoute = ({ site }) => {
  const body = indexingAllowed
    ? `User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${new URL('/sitemap-index.xml', site)}\n`
    : `# Pre-launch: search engines are kept out until ALLOW_INDEXING=true.\nUser-agent: *\nDisallow: /\n`;
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
