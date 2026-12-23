import { renderHook } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import type { PageMetadata } from '../../shared/models/seo.model';
import { addStructuredData, removeStructuredData, setPageMetadata } from './seo';
import { usePageSeo } from './usePageSeo';

const meta = (selector: string) => document.head.querySelector(selector)?.getAttribute('content');

const metadata: PageMetadata = {
  title: 'Test Page | Larios Income Tax',
  description: 'A test page.',
  keywords: ['taxes', 'immigration'],
  url: 'https://www.lariosincometax.com/test',
  image: 'https://www.lariosincometax.com/assets/images/og-image.jpg',
  locale: 'en_US',
  alternateLocales: [
    { hreflang: 'en-US', href: 'https://www.lariosincometax.com/test' },
    { hreflang: 'es-MX', href: 'https://www.lariosincometax.com/es/test' },
  ],
};

afterEach(() => {
  document.head.innerHTML = '';
  document.title = '';
});

describe('SEO', () => {
  it('sets the title, description, keywords and social tags', () => {
    setPageMetadata(metadata);
    expect(document.title).toBe(metadata.title);
    expect(meta('meta[name="description"]')).toBe('A test page.');
    expect(meta('meta[name="keywords"]')).toBe('taxes, immigration');
    expect(meta('meta[property="og:title"]')).toBe(metadata.title);
    expect(meta('meta[property="og:url"]')).toBe(metadata.url);
    expect(meta('meta[property="og:locale"]')).toBe('en_US');
    expect(meta('meta[name="twitter:card"]')).toBe('summary_large_image');
  });

  it('keeps one canonical link and replaces the alternate links', () => {
    setPageMetadata(metadata);
    setPageMetadata({ ...metadata, url: 'https://www.lariosincometax.com/other' });
    const canonicals = document.head.querySelectorAll('link[rel="canonical"]');
    expect(canonicals).toHaveLength(1);
    expect(canonicals[0].getAttribute('href')).toBe('https://www.lariosincometax.com/other');
    const alternates = [...document.head.querySelectorAll('link[rel="alternate"]')];
    expect(alternates.map(link => link.getAttribute('hreflang'))).toEqual(['en-US', 'es-MX']);
  });

  it('updates an existing meta tag instead of adding another', () => {
    setPageMetadata(metadata);
    setPageMetadata({ ...metadata, description: 'Changed.' });
    expect(document.head.querySelectorAll('meta[name="description"]')).toHaveLength(1);
    expect(meta('meta[name="description"]')).toBe('Changed.');
  });

  it('adds and removes one JSON-LD block', () => {
    addStructuredData({ '@type': 'Organization' });
    addStructuredData({ '@type': 'WebSite' });
    const blocks = document.head.querySelectorAll('script[type="application/ld+json"]');
    expect(blocks).toHaveLength(1);
    expect(JSON.parse(blocks[0].textContent ?? '')).toEqual({ '@type': 'WebSite' });
    removeStructuredData();
    expect(document.head.querySelector('script[type="application/ld+json"]')).toBeNull();
  });

  it('usePageSeo applies a page and removes its structured data on unmount', () => {
    const seo = {
      metadata,
      geo: { region: 'US-CA', placename: 'San Diego', latitude: 1, longitude: 2 },
      structuredData: [{ '@type': 'LocalBusiness' }],
    };
    const { unmount } = renderHook(() => usePageSeo(seo));
    expect(document.title).toBe(metadata.title);
    expect(meta('meta[name="geo.position"]')).toBe('1;2');
    const graph = JSON.parse(
      document.head.querySelector('script[type="application/ld+json"]')?.textContent ?? '',
    );
    expect(graph).toEqual({
      '@context': 'https://schema.org',
      '@graph': [{ '@type': 'LocalBusiness' }],
    });
    unmount();
    expect(document.head.querySelector('script[type="application/ld+json"]')).toBeNull();
  });
});
