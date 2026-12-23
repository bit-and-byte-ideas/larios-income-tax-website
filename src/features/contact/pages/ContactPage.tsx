import { useMemo } from 'react';
import { Link } from 'react-router';
import {
  getAlternateLocales,
  getLocalizedUrl,
  getOgLocale,
} from '../../../core/seo/localized-urls';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import { translate } from '../../../i18n/translate';
import {
  getBreadcrumbSchema,
  getMexicoLocalBusinessSchema,
  getUSLocalBusinessSchema,
} from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import { PhoneIcon } from '../../../shared/components/icons';
import { useLocale, useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import { OfficeMap } from '../components/OfficeMap';
import { getLocationData } from '../location-data';
import './ContactPage.css';

function getUnitedStatesSeo(): PageSeo {
  return {
    metadata: {
      title: 'Contact Us San Diego | Larios Income Tax & Immigration Office',
      description:
        'Visit our San Diego office at 3317 El Cajon Blvd. Call (619) 972-3350 for bilingual tax and immigration services. Free consultation available. Serving San Diego and Tijuana.',
      keywords: [
        'tax office San Diego',
        'immigration office San Diego',
        'El Cajon Blvd tax services',
        'contact Larios Income Tax',
        'San Diego tax help',
        'bilingual tax services',
      ],
      url: getLocalizedUrl('/contact', 'en-US'),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale('en-US'),
      alternateLocales: getAlternateLocales('/contact'),
    },
    geo: {
      region: 'US-CA',
      placename: 'San Diego',
      latitude: 32.757883,
      longitude: -117.105243,
    },
    structuredData: [
      getUSLocalBusinessSchema(),
      getBreadcrumbSchema([
        { name: translate('en-US', 'nav.home'), url: getLocalizedUrl('/', 'en-US') },
        { name: translate('en-US', 'nav.contact'), url: getLocalizedUrl('/contact', 'en-US') },
      ]),
    ],
  };
}

function getMexicoSeo(): PageSeo {
  return {
    metadata: {
      title: 'Contáctenos Tijuana | Oficina Larios Income Tax e Inmigración',
      description:
        'Visite nuestra oficina en Tijuana, Av. Las Plazas No. 17101-1. Llame al (619) 949-8007 para servicios bilingües de impuestos e inmigración. Consulta gratuita disponible.',
      keywords: [
        'servicios de impuestos Tijuana',
        'servicios de inmigración Tijuana',
        'preparación de impuestos México',
        'oficina de impuestos Tijuana',
        'ayuda con impuestos bilingüe',
      ],
      url: getLocalizedUrl('/contact', 'es-MX'),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale('es-MX'),
      alternateLocales: getAlternateLocales('/contact'),
    },
    geo: {
      region: 'MX-BC',
      placename: 'Tijuana',
      latitude: 32.520837,
      longitude: -116.971385,
    },
    structuredData: [
      getMexicoLocalBusinessSchema(),
      getBreadcrumbSchema([
        { name: translate('es-MX', 'nav.home'), url: getLocalizedUrl('/', 'es-MX') },
        { name: translate('es-MX', 'nav.contact'), url: getLocalizedUrl('/contact', 'es-MX') },
      ]),
    ],
  };
}

export function ContactPage() {
  const locale = useLocale();
  const t = useTranslate();
  const localize = useLocalizedPath();
  const location = useMemo(() => getLocationData(locale), [locale]);

  usePageSeo(useMemo(() => (locale === 'es-MX' ? getMexicoSeo() : getUnitedStatesSeo()), [locale]));

  return (
    <div className="contact-page">
      <div className="container">
        <h1 className="contact-heading">{t('contactPage.heading')}</h1>

        <div className="contact-content">
          <div className="left-column">
            <div className="image-card">
              <img
                src="/assets/images/professionals.avif"
                alt={t('contactPage.imageAlt')}
                width={940}
                height={355}
                decoding="async"
                className="contact-image"
              />
            </div>

            <p className="contact-subheading">{t('contactPage.subheading')}</p>

            <div className="call-to-action">
              <a href={`tel:${location.phoneRaw}`} className="call-button">
                <PhoneIcon className="call-icon" size={20} />
                {t('contactPage.callButton')}
              </a>
            </div>
          </div>

          <div className="right-column">
            <div className="contact-info-card">
              <div className="contact-info-card-content">
                <p className="info-item">{location.address}</p>
                <p className="info-item">
                  <a href={`mailto:${location.email}`}>{location.email}</a>
                </p>
                <p className="info-item">
                  <a href={`tel:${location.phone.replace(/[^0-9+]/g, '')}`}>{location.phone}</a>
                </p>
              </div>
            </div>

            <p className="privacy-notice">
              {t('contactPage.privacyNotice')}{' '}
              <Link to={localize('/privacy')}>{t('contactPage.privacyLink')}</Link>
            </p>

            {/* The key resets the visitor's choice when the language, and so the office, changes. */}
            <OfficeMap key={locale} address={location.address} mapSrc={location.mapSrc} />
          </div>
        </div>
      </div>
    </div>
  );
}
