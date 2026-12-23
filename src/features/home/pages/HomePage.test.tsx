import { afterEach, describe, expect, it } from 'vitest';
import { getHeadSeo, resetHead } from '../../../test/head';
import { renderWithProviders } from '../../../test/render';
import { HomePage } from './HomePage';

const SITE = 'https://lariosincometax.com';
const ALTERNATES = [
  { hreflang: 'en-US', href: `${SITE}/` },
  { hreflang: 'es-MX', href: `${SITE}/es/` },
];

afterEach(resetHead);

describe('HomePage SEO', () => {
  it('sets English metadata with the English URL as canonical', () => {
    renderWithProviders(<HomePage />, { path: '/' });
    const seo = getHeadSeo();
    expect(seo.title).toBe('Larios Income Tax & Immigration | San Diego & Tijuana');
    expect(seo.description).toContain('Bilingual tax preparation');
    expect(seo.keywords).toContain('income tax services San Diego');
    expect(seo.keywords).not.toContain('attorney');
    expect(seo.canonical).toBe(`${SITE}/`);
    expect(seo.ogUrl).toBe(`${SITE}/`);
    expect(seo.ogLocale).toBe('en_US');
    expect(seo.alternates).toEqual(ALTERNATES);
  });

  it('sets Spanish metadata with the Spanish URL as canonical', () => {
    renderWithProviders(<HomePage />, { path: '/es/', locale: 'es-MX' });
    const seo = getHeadSeo();
    expect(seo.title).toBe('Larios Income Tax e Inmigración | San Diego y Tijuana');
    expect(seo.ogTitle).toBe(seo.title);
    expect(seo.description).toContain('Preparación de impuestos');
    expect(seo.keywords).toContain('servicios de impuestos San Diego');
    expect(seo.canonical).toBe(`${SITE}/es/`);
    expect(seo.ogUrl).toBe(`${SITE}/es/`);
    expect(seo.ogLocale).toBe('es_MX');
    expect(seo.alternates).toEqual(ALTERNATES);
  });

  // Search results cut titles past about 60 characters and descriptions past about 160.
  it.each([
    ['/', 'en-US'],
    ['/es/', 'es-MX'],
  ] as const)('keeps the %s title and description short enough for search results', (path, locale) => {
    renderWithProviders(<HomePage />, { path, locale });
    const seo = getHeadSeo();
    expect(seo.title.length).toBeLessThanOrEqual(60);
    expect(seo.description?.length).toBeLessThanOrEqual(160);
  });
});
