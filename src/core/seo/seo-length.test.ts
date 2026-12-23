import indexHtml from '../../../index.html?raw';
import { cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getPageLocales, localizePath } from '../../i18n/locales';
import { BUSINESS_SERVICES } from '../../shared/constants/services.constants';
import { getHeadSeo, resetHead } from '../../test/head';
import { renderApp } from '../../test/render';

// Search results cut titles past about 60 characters and descriptions past about 160.
const MAX_TITLE = 60;
const MAX_DESCRIPTION = 160;

const PAGE_PATHS = [
  '/',
  '/services',
  ...BUSINESS_SERVICES.map(service => `/services/${service.id}`),
  '/appointments',
  '/contact',
  '/privacy',
  '/terms',
].flatMap(path => getPageLocales(path).map(locale => localizePath(path, locale)));

describe('SEO title and description length', () => {
  afterEach(() => {
    cleanup();
    resetHead();
  });

  it.each(PAGE_PATHS)('%s fits in search results', path => {
    renderApp(path);
    const { title, description } = getHeadSeo();
    expect(title.length).toBeGreaterThan(0);
    expect(title.length, title).toBeLessThanOrEqual(MAX_TITLE);
    expect(description?.length, description ?? '').toBeLessThanOrEqual(MAX_DESCRIPTION);
  });

  it('index.html, shown before the app starts, fits too', () => {
    const html = new DOMParser().parseFromString(indexHtml, 'text/html');
    const title = html.title;
    const description = html.querySelector('meta[name="description"]')?.getAttribute('content');
    expect(title.length, title).toBeLessThanOrEqual(MAX_TITLE);
    expect(description?.length, description ?? '').toBeLessThanOrEqual(MAX_DESCRIPTION);
  });
});
