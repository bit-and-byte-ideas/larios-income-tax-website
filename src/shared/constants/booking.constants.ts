/**
 * Online booking runs on Microsoft Bookings, for the San Diego office.
 *
 * The appointments page embeds this URL in an iframe and also links to it, so a visitor can
 * open the calendar in its own tab. The iframe is allowed by `frame-src` in the CSP
 * (`public/staticwebapp.config.json`); a change of origin needs a change there too.
 * Microsoft only lets HTTPS pages frame it (`frame-ancestors https:`).
 */
export const BOOKING_URL =
  'https://bookings.cloud.microsoft/book/LariosIncomeTaxImmigrationSanDiego@lariosincometax.com/?ismsaljsauthenabled';

/** The origin the CSP's `frame-src` must allow for the booking iframe. */
export const BOOKING_ORIGIN = new URL(BOOKING_URL).origin;
