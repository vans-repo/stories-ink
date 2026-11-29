import { site } from '../config/site';

/**
 * Indexing is off until launch. Set ALLOW_INDEXING=true in Vercel (Production only)
 * at launch: robots.txt then allows crawling and pages drop their noindex tag.
 */
export const indexingAllowed = (process.env.ALLOW_INDEXING ?? import.meta.env.ALLOW_INDEXING) === 'true';

export const orgId = (base: URL | string) => new URL('/#organization', base).toString();

export function organizationLd(base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': orgId(base),
    name: site.name,
    url: new URL('/', base).toString(),
    description: site.tagline,
    founder: { '@type': 'Person', name: site.founder },
    ...(site.contactEmail ? { email: site.contactEmail } : {}),
    sameAs: [site.social.instagram, site.social.youtube].filter(Boolean),
    ...(site.whatsappNumber
      ? { contactPoint: { '@type': 'ContactPoint', telephone: `+${site.whatsappNumber}`, contactType: 'customer service', areaServed: 'NG', availableLanguage: ['en'] } }
      : {}),
  };
}

export function websiteLd(base: URL | string) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: site.name,
    url: new URL('/', base).toString(),
    publisher: { '@id': orgId(base) },
  };
}

export function breadcrumbLd(base: URL | string, crumbs: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.name, item: new URL(c.path, base).toString() })),
  };
}
