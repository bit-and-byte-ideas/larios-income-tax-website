import { useMemo } from 'react';
import { Link } from 'react-router';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import { getAllServices } from '../../../shared/constants/services.constants';
import {
  getBreadcrumbSchema,
  getServicesListSchema,
} from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { Service } from '../../../shared/models/service.model';
import { useLocale, useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import './ServicesPage.css';

function getServicesSeo(services: Service[]): PageSeo {
  return {
    metadata: {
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
        'immigration attorney',
        'certified translations',
        'dual citizenship',
        'global entry',
        'sentri application',
      ],
      url: `${SITE_URL}/services`,
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: 'en_US',
      alternateLocales: [
        { hreflang: 'en-US', href: `${SITE_URL}/services` },
        { hreflang: 'es-MX', href: `${SITE_URL}/es/services` },
      ],
    },
    structuredData: [
      getServicesListSchema(services),
      getBreadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Services', url: `${SITE_URL}/services` },
      ]),
    ],
  };
}

export function ServicesPage() {
  const locale = useLocale();
  const t = useTranslate();
  const localize = useLocalizedPath();
  const services = useMemo(() => getAllServices(locale), [locale]);

  usePageSeo(useMemo(() => getServicesSeo(services), [services]));

  return (
    <div className="services-page">
      <h1 className="services-page-heading">{t('servicesPage.heading')}</h1>

      <div className="services-list">
        {services.map(service => (
          <Link
            key={service.id}
            to={localize(`/services/${service.id}`)}
            className="service-card"
            aria-label={`View details for ${service.title}`}
          >
            <div className="service-image">
              <img src={service.image} alt={service.title} />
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
