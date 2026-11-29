// Outbound-click tracking (Selar, WhatsApp, YouTube, socials). Sends to
// Vercel Web Analytics custom events or Plausible, whichever is present.
// Note: Vercel custom events need a paid Vercel plan; page views work on Hobby.
declare global {
  interface Window {
    va?: (type: 'event', payload: { name: string; data?: Record<string, string> }) => void;
    plausible?: (name: string, opts?: { props?: Record<string, string> }) => void;
  }
}

function send(name: string, data: Record<string, string> = {}) {
  window.va?.('event', { name, data });
  window.plausible?.(name, { props: data });
}

function kindOf(a: HTMLAnchorElement): string | null {
  if (a.dataset.track) return a.dataset.track;
  const host = a.hostname;
  if (/selar\.(co|com)$/.test(host)) return 'selar';
  if (host === 'wa.me' || host.endsWith('whatsapp.com')) return 'whatsapp';
  if (/youtube\.com$|youtu\.be$/.test(host)) return 'youtube';
  if (host.endsWith('instagram.com')) return 'instagram';
  return null;
}

document.addEventListener('click', (e) => {
  const el = (e.target as HTMLElement).closest<HTMLElement>('a, [data-track]');
  if (!el) return;
  const kind = el instanceof HTMLAnchorElement ? kindOf(el) : el.dataset.track ?? null;
  if (!kind) return;
  const data: Record<string, string> = { page: location.pathname };
  if (el.dataset.story) data.story = el.dataset.story;
  if (el.dataset.lang) data.lang = el.dataset.lang;
  send(`click_${kind}`, data);
});

window.addEventListener('si:track', (e) => send((e as CustomEvent<{ name: string }>).detail.name, { page: location.pathname }));

export {};
