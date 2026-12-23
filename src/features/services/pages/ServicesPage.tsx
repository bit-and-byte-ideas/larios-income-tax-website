import { useMemo } from 'react';
import { Link } from 'react-router';
import {
  getAlternateLocales,
  getLocalizedUrl,
  getOgLocale,
} from '../../../core/seo/localized-urls';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import type { Locale } from '../../../i18n/locales';
import { translate } from '../../../i18n/translate';
import {
  getAllServices,
  SERVICE_IMAGE_SIZE,
} from '../../../shared/constants/services.constants';
import {
  getBreadcrumbSchema,
  getServicesListSchema,
} from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { SeoText } from '../../../shared/models/seo.model';
import type { Service } from '../../../shared/models/service.model';
import { useLocale, useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import './ServicesPage.css';

const SERVICES_SEO_TEXT: Record<Locale, SeoText> = {
  'en-US': {
    title: 'Our Services | Tax, Immigration & Translation | Larios Income Tax',
    description:
      'Complete tax preparation, immigration assistance, certified translations, ITIN applications, citizenship services, and more. Serving San Diego and Tijuana with bilingual expertise. View all our professional services.',
    keywords: [
      'tax services',
      'immigration services',
      'translation services',
      'ITIN application',
      'citizenship services',
      'visa assistance',
      'tax preparation',
      'immigration forms help',
      'certified translations',
      'dual citizenship',
      'global entry',
      'sentri application',
    ],
  },
  'es-MX': {
    title: 'Nuestros Servicios | Impuestos, Inmigración y Traducciones | Larios Income Tax',
    description:
      'Preparación de impuestos, asistencia migratoria, traducciones certificadas, trámite de ITIN, servicios de ciudadanía y más. Atendemos San Diego y Tijuana con experiencia bilingüe. Conozca todos nuestros servicios profesionales.',
    keywords: [
      'servicios de impuestos',
      'servicios de inmigración',
      'servicios de traducción',
      'solicitud de ITIN',
      'servicios de ciudadanía',
      'asistencia con visas',
      'preparación de impuestos',
      'trámites migratorios',
      'traducciones certificadas',
      'doble nacionalidad',
      'Global Entry',
      'solicitud de SENTRI',
    ],
  },
};

function getServicesSeo(services: Service[], locale: Locale): PageSeo {
  return {
    metadata: {
      ...SERVICES_SEO_TEXT[locale],
      url: getLocalizedUrl('/services', locale),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale(locale),
      alternateLocales: getAlternateLocales('/services'),
    },
    structuredData: [
      getServicesListSchema(services),
      getBreadcrumbSchema([
        { name: translate(locale, 'nav.home'), url: getLocalizedUrl('/', locale) },
        { name: translate(locale, 'nav.services'), url: getLocalizedUrl('/services', locale) },
      ]),
    ],
  };
}

export function ServicesPage() {
  const locale = useLocale();
  const t = useTranslate();
  const localize = useLocalizedPath();
  const services = useMemo(() => getAllServices(locale), [locale]);

  usePageSeo(useMemo(() => getServicesSeo(services, locale), [services, locale]));

  return (
    <div className="services-page">
      <h1 className="services-page-heading">{t('servicesPage.heading')}</h1>

      <div className="services-list">
        {services.map((service, index) => (
          <Link
            key={service.id}
            to={localize(`/services/${service.id}`)}
            className="service-card"
          >
            <div className="service-image">
              <img
                src={service.image}
                srcSet={service.imageSrcSet}
                sizes="(max-width: 1024px) 100vw, 50vw"
                width={SERVICE_IMAGE_SIZE.width}
                height={SERVICE_IMAGE_SIZE.height}
                alt=""
                loading={index < 2 ? 'eager' : 'lazy'}
                decoding="async"
                style={{ objectPosition: service.imagePosition }}
              />
            </div>
            <div className="service-content">
              <h2>{service.title.toUpperCase()}</h2>
              <p className="service-brief-description">{service.briefDescription}</p>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
}
