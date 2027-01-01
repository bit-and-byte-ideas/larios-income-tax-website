import { describe, expect, it } from 'vitest';
import { LOCALES } from '../../i18n/locales';
import { cspSources } from '../../test/csp';
import { BOOKING_URLS } from './booking.constants';

describe('booking constants', () => {
  it.each([
    ['San Diego', 'en-US', 'LariosIncomeTaxImmigrationSanDiego'],
    ['Tijuana', 'es-MX', 'LariosIncomeTaxImmigrationTijuana'],
  ] as const)('points to the %s office on Microsoft Bookings in %s', (_office, locale, mailbox) => {
    const url = new URL(BOOKING_URLS[locale]);
    expect(url.origin).toBe('https://bookings.cloud.microsoft');
    expect(decodeURIComponent(url.pathname)).toBe(`/book/${mailbox}@lariosincometax.com/`);
  });

  it.each(LOCALES)('is allowed by the CSP frame-src in %s, so the iframe is not blocked', locale => {
    expect(cspSources('frame-src')).toContain(new URL(BOOKING_URLS[locale]).origin);
  });

  it('keeps the Google Maps embed allowed alongside it', () => {
    expect(cspSources('frame-src')).toContain('https://www.google.com');
  });
});
