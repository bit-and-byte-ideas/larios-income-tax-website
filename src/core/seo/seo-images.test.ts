import indexHtml from '../../../index.html?raw';
import { cleanup } from '@testing-library/react';
import { afterEach, describe, expect, it } from 'vitest';
import { getPageLocales, localizePath } from '../../i18n/locales';
import { BUSINESS_SERVICES } from '../../shared/constants/services.constants';
import { SITE_URL } from '../../shared/constants/site.constants';
import { resetHead } from '../../test/head';
import { renderApp } from '../../test/render';

/** Files in `public/`, as the URL paths they are served at. Only the keys are used; nothing is loaded. */
const PUBLIC_FILES = Object.keys(import.meta.glob('../../../public/**/*')).map(file =>
  file.replace('../../../public', ''),
);

const PAGE_PATHS = [
  '/',
  '/services',
  ...BUSINESS_SERVICES.map(service => `/services/${service.id}`),
  '/appointments',
  '/contact',
  '/privacy',
  '/terms',
].flatMap(path => getPageLocales(path).map(locale => localizePath(path, locale)));

/** A JPEG on this site: social crawlers do not reliably support AVIF. */
const SOCIAL_IMAGE = new RegExp(`^${SITE_URL.replace(/\./g, '\\.')}/.+\\.jpg$`);

const IMAGE_EXTENSION = /\.(?:avif|gif|ico|jpe?g|png|svg|webp)$/i;

/** Paths of the site's own images in some HTML: absolute (`SITE_URL/...`) or root-relative, JSON-LD included. */
function getLocalImages(html: string): string[] {
  const quoted = [...html.matchAll(/"([^"]*)"/g)].map(match => match[1].replace(SITE_URL, ''));
  return quoted.filter(value => value.startsWith('/') && IMAGE_EXTENSION.test(value));
}

const getMissingFiles = (images: string[]) => images.filter(path => !PUBLIC_FILES.includes(path));

function getSocialImages(head: ParentNode) {
  const content = (key: string) =>
    head.querySelector(`meta[name="${key}"], meta[property="${key}"]`)?.getAttribute('content');
  return [content('og:image'), content('twitter:image')];
}

describe('SEO images', () => {
  afterEach(() => {
    cleanup();
    resetHead();
  });

  it('index.html uses images that exist in public/', () => {
    const { head } = new DOMParser().parseFromString(indexHtml, 'text/html');
    // Social crawlers do not reliably support AVIF, so the share images are JPEG.
    for (const image of getSocialImages(head)) {
      expect(image).toMatch(SOCIAL_IMAGE);
    }
    const images = getLocalImages(indexHtml);
    expect(images).toContain('/favicon.ico');
    expect(getMissingFiles(images)).toEqual([]);
  });

  it.each(PAGE_PATHS)('%s uses SEO images that exist in public/', path => {
    renderApp(path);
    for (const image of getSocialImages(document.head)) {
      expect(image).toMatch(SOCIAL_IMAGE);
    }
    expect(getMissingFiles(getLocalImages(document.head.innerHTML))).toEqual([]);
  });
});
