// Runs after `astro build`. The Vercel adapter writes .vercel/output/config.json
// itself (vercel.json headers are not carried over), so add site-wide security
// headers to it here.
import { readFileSync, writeFileSync, existsSync } from 'node:fs';

const path = new URL('../.vercel/output/config.json', import.meta.url);
if (!existsSync(path)) {
  console.warn('[headers] .vercel/output/config.json not found; skipped');
  process.exit(0);
}
const config = JSON.parse(readFileSync(path, 'utf8'));
const headers = {
  'X-Content-Type-Options': 'nosniff',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'X-Frame-Options': 'SAMEORIGIN',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=()',
  'Strict-Transport-Security': 'max-age=31536000; includeSubDomains',
};
config.routes = config.routes ?? [];
if (!config.routes.some((r) => r.headers?.['X-Content-Type-Options'])) {
  config.routes.unshift({ src: '/(.*)', headers, continue: true });
}
writeFileSync(path, JSON.stringify(config, null, 2));
console.log('[headers] security headers added to Vercel config');
