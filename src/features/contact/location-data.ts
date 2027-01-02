import type { Locale } from '../../i18n/locales';
import { BUSINESS_INFO } from '../../shared/constants/business-info.constants';

export interface LocationData {
  country: string;
  address: string;
  email: string;
  phone: string;
  /** `tel:` link with the country code, so it also dials from the other side of the border. */
  phoneLink: string;
  mapSrc: string;
}

/** Only Google Maps embeds may be framed (the CSP `frame-src` allows nothing else). */
const ALLOWED_MAP_ORIGINS = ['https://www.google.com'];

export function getSafeMapSrc(url: string): string {
  try {
    if (ALLOWED_MAP_ORIGINS.includes(new URL(url).origin)) return url;
  } catch {
    // Invalid URL: fall through
  }
  return 'about:blank';
}

/** A Google Maps search for an address, opened as a normal link instead of an embed. */
export function getMapLink(address: string): string {
  return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(address)}`;
}

/**
 * The office shown on the contact page follows the locale:
 * English shows the United States office, Spanish the Mexico office.
 */
export function getLocationData(locale: Locale): LocationData {
  const location =
    locale === 'es-MX' ? BUSINESS_INFO.locations.mexico : BUSINESS_INFO.locations.us;
  return {
    country: location.address.country,
    address: location.address.formatted,
    email: location.contact.email,
    phone: location.contact.phoneFormatted,
    phoneLink: location.contact.phoneLink,
    mapSrc: location.mapEmbed,
  };
}
