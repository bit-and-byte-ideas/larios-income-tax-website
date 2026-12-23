import {
  getAlternateLocales,
  getLocalizedUrl,
  getOgLocale,
} from '../../../core/seo/localized-urls';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import type { Locale } from '../../../i18n/locales';
import { translate } from '../../../i18n/translate';
import { useTranslate } from '../../../i18n/useLocale';
import { BOOKING_URL } from '../../../shared/constants/booking.constants';
import { getBreadcrumbSchema } from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import './BookOnlinePage.css';

/** The page is on the English site only (booking is for the San Diego office). */
const LOCALE: Locale = 'en-US';

function getBookOnlineSeo(): PageSeo {
  return {
    metadata: {
      title: 'Book an Appointment Online | Larios Income Tax & Immigration San Diego',
      description:
        'Book your tax preparation, immigration or translation appointment online at our San Diego office. Pick a service, date and time that work for you. Bilingual service, free consultation.',
      keywords: [
        'book tax appointment San Diego',
        'schedule tax preparation',
        'immigration appointment San Diego',
        'online booking tax office',
        'free tax consultation',
        'bilingual tax services',
      ],
      url: getLocalizedUrl('/appointments', LOCALE),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale(LOCALE),
      alternateLocales: getAlternateLocales('/appointments'),
    },
    structuredData: [
      getBreadcrumbSchema([
        { name: translate(LOCALE, 'nav.home'), url: getLocalizedUrl('/', LOCALE) },
        {
          name: translate(LOCALE, 'nav.bookOnline'),
          url: getLocalizedUrl('/appointments', LOCALE),
        },
      ]),
    ],
  };
}

const BOOK_ONLINE_SEO = getBookOnlineSeo();

export function BookOnlinePage() {
  const t = useTranslate();

  usePageSeo(BOOK_ONLINE_SEO);

  return (
    <div className="book-online-page">
      <div className="container">
        <h1 className="book-online-heading">{t('bookOnline.heading')}</h1>
        <p className="book-online-intro">{t('bookOnline.intro')}</p>

        <div className="booking-frame-container">
          <iframe src={BOOKING_URL} title={t('bookOnline.frameTitle')} className="booking-frame" />
        </div>

        <p className="booking-fallback">
          {t('bookOnline.fallback')}{' '}
          <a
            href={BOOKING_URL}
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
