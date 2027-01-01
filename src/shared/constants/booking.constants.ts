import type { Locale } from '../../i18n/locales';

/**
 * Online booking runs on Microsoft Bookings. Each office has its own calendar: the English page
 * shows San Diego, the Spanish page shows Tijuana, like the contact page.
 *
 * The appointments page embeds the URL in an iframe and also links to it, so a visitor can
 * open the calendar in its own tab. The iframe is allowed by `frame-src` in the CSP
 * (`public/staticwebapp.config.json`); a change of origin needs a change there too.
 * Microsoft only lets HTTPS pages frame it (`frame-ancestors https:`).
 */
export const BOOKING_URLS: Readonly<Record<Locale, string>> = {
  'en-US':
    'https://bookings.cloud.microsoft/book/LariosIncomeTaxImmigrationSanDiego@lariosincometax.com/?ismsaljsauthenabled',
  'es-MX':
    'https://bookings.cloud.microsoft/book/LariosIncomeTaxImmigrationTijuana@lariosincometax.com/?ismsaljsauthenabled',
};
