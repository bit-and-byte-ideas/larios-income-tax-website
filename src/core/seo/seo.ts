/**
 * Document-head SEO helpers: title, meta tags, canonical/hreflang links and JSON-LD.
 *
 * Pages call these from an effect (see `usePageSeo`). Tags are updated in place,
 * matching on `name` or `property`, so static tags from `index.html` are overwritten
 * rather than duplicated.
 */
import type {
  AlternateLocale,
  GeoMetadata,
  JsonLd,
  OpenGraphConfig,
  PageMetadata,
  TwitterCardConfig,
} from '../../shared/models/seo.model';

const STRUCTURED_DATA_ID = 'seo-structured-data';

type MetaTag = { name: string; content: string } | { property: string; content: string };

/** Creates or updates a `<meta>` tag identified by its `name` or `property` attribute. */
export function updateMetaTag(tag: MetaTag): void {
  const [attribute, key] = 'name' in tag ? ['name', tag.name] : ['property', tag.property];
  let element = document.head.querySelector<HTMLMetaElement>(`meta[${attribute}="${key}"]`);
  if (!element) {
    element = document.createElement('meta');
    element.setAttribute(attribute, key);
    document.head.appendChild(element);
  }
  element.setAttribute('content', tag.content);
}

/**
 * Set comprehensive page metadata including title, description, OG tags, and Twitter cards
 */
export function setPageMetadata(config: PageMetadata): void {
  document.title = config.title;

  updateMetaTag({ name: 'title', content: config.title });
  updateMetaTag({ name: 'description', content: config.description });

  if (config.keywords && config.keywords.length > 0) {
    updateMetaTag({ name: 'keywords', content: config.keywords.join(', ') });
  }

  setOpenGraphTags({
    title: config.title,
    description: config.description,
    url: config.url,
    image: config.image,
    type: config.type || 'website',
    locale: config.locale || 'en_US',
    siteName: 'Larios Income Tax and Immigration',
  });

  setTwitterCardTags({
    card: config.image ? 'summary_large_image' : 'summary',
    title: config.title,
    description: config.description,
    image: config.image,
  });

  setCanonicalUrl(config.url);

  if (config.alternateLocales && config.alternateLocales.length > 0) {
    setAlternateLocales(config.alternateLocales);
  }
}

/**
 * Set Open Graph meta tags for social media sharing
 */
export function setOpenGraphTags(config: OpenGraphConfig): void {
  updateMetaTag({ property: 'og:type', content: config.type || 'website' });
  updateMetaTag({ property: 'og:url', content: config.url });
  updateMetaTag({ property: 'og:title', content: config.title });
  updateMetaTag({ property: 'og:description', content: config.description });

  if (config.image) {
    updateMetaTag({ property: 'og:image', content: config.image });
  }
  if (config.locale) {
    updateMetaTag({ property: 'og:locale', content: config.locale });
  }
  if (config.siteName) {
    updateMetaTag({ property: 'og:site_name', content: config.siteName });
  }
}

/**
 * Set Twitter Card meta tags for Twitter sharing
 */
export function setTwitterCardTags(config: TwitterCardConfig): void {
  updateMetaTag({ name: 'twitter:card', content: config.card });
  updateMetaTag({ name: 'twitter:title', content: config.title });
  updateMetaTag({ name: 'twitter:description', content: config.description });

  if (config.image) {
    updateMetaTag({ name: 'twitter:image', content: config.image });
  }
  if (config.site) {
    updateMetaTag({ name: 'twitter:site', content: config.site });
  }
  if (config.creator) {
    updateMetaTag({ name: 'twitter:creator', content: config.creator });
  }
}

/**
 * Set canonical URL to avoid duplicate content issues
 */
export function setCanonicalUrl(url: string): void {
  document.head.querySelector('link[rel="canonical"]')?.remove();

  const link = document.createElement('link');
  link.setAttribute('rel', 'canonical');
  link.setAttribute('href', url);
  document.head.appendChild(link);
}

/**
 * Set alternate locale links (hreflang) for bilingual content
 */
export function setAlternateLocales(locales: AlternateLocale[]): void {
  document.head.querySelectorAll('link[rel="alternate"]').forEach(link => link.remove());

  for (const locale of locales) {
    const link = document.createElement('link');
    link.setAttribute('rel', 'alternate');
    link.setAttribute('hreflang', locale.hreflang);
    link.setAttribute('href', locale.href);
    document.head.appendChild(link);
  }
}

/**
 * Set geographic meta tags for local SEO
 */
export function setGeoMetadata(geo: GeoMetadata): void {
  updateMetaTag({ name: 'geo.region', content: geo.region });
  updateMetaTag({ name: 'geo.placename', content: geo.placename });
  updateMetaTag({ name: 'geo.position', content: `${geo.latitude};${geo.longitude}` });
  updateMetaTag({ name: 'ICBM', content: `${geo.latitude}, ${geo.longitude}` });
}

/**
 * Add structured data (JSON-LD) to the page, replacing any added before.
 *
 * A JSON-LD block is data, not script, so the site's strict CSP (`script-src 'self'`)
 * does not apply to it.
 */
export function addStructuredData(schema: JsonLd): void {
  removeStructuredData();

  const script = document.createElement('script');
  script.id = STRUCTURED_DATA_ID;
  script.type = 'application/ld+json';
  script.text = JSON.stringify(schema);
  document.head.appendChild(script);
}

/**
 * Add multiple structured data schemas to the page, as one `@graph`
 */
export function addMultipleStructuredData(schemas: JsonLd[]): void {
  addStructuredData({ '@context': 'https://schema.org', '@graph': schemas });
}

/**
 * Remove structured data from the page (cleanup)
 */
export function removeStructuredData(): void {
  document.getElementById(STRUCTURED_DATA_ID)?.remove();
}
