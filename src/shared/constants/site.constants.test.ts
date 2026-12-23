import indexHtml from '../../../index.html?raw';
import notFoundHtml from '../../../public/404.html?raw';
import robotsTxt from '../../../public/robots.txt?raw';
import sitemapXml from '../../../public/sitemap.xml?raw';
import { describe, expect, it } from 'vitest';
import { SITE_URL } from './site.constants';

/** Every origin of this site (with or without `www`) that a file mentions. */
function siteOrigins(text: string): string[] {
  return [...text.matchAll(/https?:\/\/(?:www\.)?lariosincometax\.com/g)].map(match => match[0]);
}

describe('SITE_URL', () => {
  it('is the www host, which the bare domain redirects to', () => {
    expect(SITE_URL).toBe('https://www.lariosincometax.com');
  });

  it.each([
    ['index.html', indexHtml],
    ['public/404.html', notFoundHtml],
    ['public/robots.txt', robotsTxt],
    ['public/sitemap.xml', sitemapXml],
  ])('is the only site origin in %s', (_file, text) => {
    for (const origin of siteOrigins(text)) {
      expect(origin).toBe(SITE_URL);
    }
  });
});
