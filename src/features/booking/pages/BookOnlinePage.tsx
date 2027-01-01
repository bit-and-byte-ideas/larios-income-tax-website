import { useMemo } from 'react';
import {
  getAlternateLocales,
  getLocalizedUrl,
  getOgLocale,
} from '../../../core/seo/localized-urls';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import type { Locale } from '../../../i18n/locales';
import { translate } from '../../../i18n/translate';
import { useLocale, useTranslate } from '../../../i18n/useLocale';
import { BOOKING_URLS } from '../../../shared/constants/booking.constants';
import { getBreadcrumbSchema } from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { SeoText } from '../../../shared/models/seo.model';
import { BookingCalendar } from '../components/BookingCalendar';
import './BookOnlinePage.css';

const BOOK_ONLINE_SEO_TEXT: Record<Locale, SeoText> = {
  'en-US': {
    title: 'Book an Appointment Online | Larios Income Tax San Diego',
    description:
      'Book a tax preparation, immigration or translation appointment at our San Diego office. Pick the service, date and time. Bilingual, free consultation.',
    keywords: [
      'book tax appointment San Diego',
      'schedule tax preparation',
      'immigration appointment San Diego',
      'online booking tax office',
      'free tax consultation',
      'bilingual tax services',
    ],
  },
  'es-MX': {
    title: 'Agende su Cita en Línea | Larios Income Tax Tijuana',
    description:
      'Agende en línea una cita de impuestos, inmigración o traducciones en nuestra oficina de Tijuana. Elija la fecha y la hora. Consulta gratuita y bilingüe.',
    keywords: [
      'cita impuestos Tijuana',
      'agendar cita preparación de impuestos',
      'cita inmigración Tijuana',
      'citas en línea oficina de impuestos',
      'consulta gratuita de impuestos',
      'servicios de impuestos bilingües',
    ],
  },
};

function getBookOnlineSeo(locale: Locale): PageSeo {
  return {
    metadata: {
      ...BOOK_ONLINE_SEO_TEXT[locale],
      url: getLocalizedUrl('/appointments', locale),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale(locale),
      alternateLocales: getAlternateLocales('/appointments'),
    },
    structuredData: [
      getBreadcrumbSchema([
        { name: translate(locale, 'nav.home'), url: getLocalizedUrl('/', locale) },
        {
          name: translate(locale, 'nav.bookOnline'),
          url: getLocalizedUrl('/appointments', locale),
        },
      ]),
    ],
  };
}

export function BookOnlinePage() {
  const locale = useLocale();
  const t = useTranslate();

  usePageSeo(useMemo(() => getBookOnlineSeo(locale), [locale]));

  return (
    <div className="book-online-page">
      <div className="container">
        <h1 className="book-online-heading">{t('bookOnline.heading')}</h1>
        <p className="book-online-intro">{t('bookOnline.intro')}</p>

        {/* Keyed by locale: switching language shows the other office, which asks the visitor again. */}
        <BookingCalendar key={locale} />

        <p className="booking-fallback">
          {t('bookOnline.fallback')}{' '}
          <a
            href={BOOKING_URLS[locale]}
            target="_blank"
            rel="noopener"
            className="booking-link"
            aria-label={t('bookOnline.scheduleLinkAriaLabel')}
          >
            {t('bookOnline.scheduleLink')}
          </a>
        </p>
      </div>
    </div>
  );
}
