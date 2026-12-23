import { describe, expect, it } from 'vitest';
import { cspSources } from '../../test/csp';
import { BOOKING_ORIGIN, BOOKING_URL } from './booking.constants';

describe('booking constants', () => {
  it('points to the San Diego office on Microsoft Bookings over HTTPS', () => {
    const url = new URL(BOOKING_URL);
    expect(url.protocol).toBe('https:');
    expect(url.hostname).toBe('bookings.cloud.microsoft');
    expect(decodeURIComponent(url.pathname)).toBe(
      '/book/LariosIncomeTaxImmigrationSanDiego@lariosincometax.com/',
    );
  });

  it('derives the origin from the URL', () => {
    expect(BOOKING_ORIGIN).toBe('https://bookings.cloud.microsoft');
  });

  it('is allowed by the CSP frame-src, so the iframe is not blocked', () => {
    expect(cspSources('frame-src')).toContain(BOOKING_ORIGIN);
  });

  it('keeps the Google Maps embed allowed alongside it', () => {
    expect(cspSources('frame-src')).toContain('https://www.google.com');
  });
});
