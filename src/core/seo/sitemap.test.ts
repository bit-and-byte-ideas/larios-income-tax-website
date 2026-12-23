import sitemapXml from '../../../public/sitemap.xml?raw';
import robotsTxt from '../../../public/robots.txt?raw';
import { describe, expect, it } from 'vitest';
import { getPageLocales } from '../../i18n/locales';
import { BUSINESS_SERVICES } from '../../shared/constants/services.constants';
import { getAlternateLocales, getLocalizedUrl } from './localized-urls';

const XHTML = 'http://www.w3.org/1999/xhtml';

/** Every page the router serves, without the locale prefix. */
const APP_PATHS = [
  '/',
  '/services',
  ...BUSINESS_SERVICES.map(service => `/services/${service.id}`),
  '/appointments',
  '/contact',
  '/privacy',
  '/terms',
];

const sitemap = new DOMParser().parseFromString(sitemapXml, 'application/xml');
const urls = [...sitemap.querySelectorAll('url')];

describe('public/sitemap.xml', () => {
  it('lists every page in each of its languages, and nothing else', () => {
    const expected = APP_PATHS.flatMap(path =>
      getPageLocales(path).map(locale => getLocalizedUrl(path, locale)),
    );
    const listed = urls.map(url => url.querySelector('loc')?.textContent);
    expect(listed.toSorted()).toEqual(expected.toSorted());
  });

  it.each(APP_PATHS)('gives %s the same hreflang alternates as the page', path => {
    for (const locale of getPageLocales(path)) {
      const entry = urls.find(
        url => url.querySelector('loc')?.textContent === getLocalizedUrl(path, locale),
      );
      const alternates = [...(entry?.getElementsByTagNameNS(XHTML, 'link') ?? [])].map(link => ({
        hreflang: link.getAttribute('hreflang'),
        href: link.getAttribute('href'),
      }));
      expect(alternates).toEqual(getAlternateLocales(path));
    }
  });
});

describe('public/robots.txt', () => {
  it('points to the sitemap', () => {
    expect(robotsTxt).toContain('Sitemap: https://www.lariosincometax.com/sitemap.xml');
  });

  it('lists the booking page in English only', () => {
    const listed = urls.map(url => url.querySelector('loc')?.textContent);
    expect(listed).toContain('https://www.lariosincometax.com/appointments');
    expect(listed).not.toContain('https://www.lariosincometax.com/es/appointments');
    expect(sitemapXml).not.toContain('/es/appointments');
  });

  it('lets crawlers reach every page, the booking page included', () => {
    expect(robotsTxt).toContain('Allow: /');
    expect(robotsTxt).not.toMatch(/^Disallow:/m);
  });
});
