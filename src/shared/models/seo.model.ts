export interface PageMetadata {
  title: string;
  description: string;
  keywords?: string[];
  url: string;
  image?: string;
  type?: 'website' | 'article';
  locale?: string;
  alternateLocales?: AlternateLocale[];
}

/** A page's search text in one locale: title, meta description and keywords. */
export interface SeoText {
  title: string;
  description: string;
  keywords: string[];
}

export interface AlternateLocale {
  hreflang: string;
  href: string;
}

export interface OpenGraphConfig {
  title: string;
  description: string;
  url: string;
  image?: string;
  type?: 'website' | 'article';
  locale?: string;
  siteName?: string;
}

export interface TwitterCardConfig {
  card: 'summary' | 'summary_large_image' | 'app' | 'player';
  title: string;
  description: string;
  image?: string;
  site?: string;
  creator?: string;
}

export interface GeoMetadata {
  region: string;
  placename: string;
  latitude: number;
  longitude: number;
}

/** A schema.org JSON-LD object. */
export type JsonLd = Record<string, unknown>;
