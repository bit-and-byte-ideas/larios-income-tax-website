import { useMemo } from 'react';
import { useParams } from 'react-router';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import { BUSINESS_INFO } from '../../../shared/constants/business-info.constants';
import { getServiceById } from '../../../shared/constants/services.constants';
import {
  getBreadcrumbSchema,
  getServiceSchema,
} from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { PageMetadata } from '../../../shared/models/seo.model';
import type { Service } from '../../../shared/models/service.model';
import { useLocale, useTranslate } from '../../../i18n/useLocale';
import './ServiceDetailPage.css';

/** Service-specific SEO metadata (English; used by both locales). */
const SERVICE_METADATA: Record<
  string,
  { title: string; description: string; keywords: string[] }
> = {
  'tax-preparation': {
    title: 'Tax Preparation Services San Diego & Tijuana | Larios Income Tax',
    description:
      'Expert tax preparation for individuals and businesses. Maximum refund guarantee. Bilingual service in San Diego and Tijuana. Free consultation available.',
    keywords: [
      'tax preparation San Diego',
      'income tax services',
      'tax filing San Diego',
      'bilingual tax help',
      'tax return preparation',
      'tax refund',
    ],
  },
  'immigration-services': {
    title: 'Immigration Services San Diego & Tijuana | Visas, Green Cards, Citizenship',
    description:
      'Comprehensive immigration assistance including family petitions, green cards, naturalization, and DACA. Expert bilingual service in San Diego and Tijuana.',
    keywords: [
      'immigration services San Diego',
      'immigration services Tijuana',
      'visa assistance',
      'green card application',
      'naturalization help',
      'DACA services',
    ],
  },
  itins: {
    title: 'ITIN Application Services San Diego | Individual Taxpayer ID Number',
    description:
      'Professional ITIN application and renewal services. IRS-authorized Certifying Acceptance Agent. No need to mail original documents. Bilingual assistance available.',
    keywords: [
      'ITIN application services',
      'ITIN San Diego',
      'individual taxpayer identification number',
      'ITIN renewal',
      'tax ID number',
    ],
  },
  translations: {
    title: 'Certified Translation Services San Diego & Tijuana | Larios Income Tax',
    description:
      'Professional certified translation services for legal documents, immigration papers, and more. English to Spanish and Spanish to English. Fast turnaround.',
    keywords: [
      'certified translation services',
      'translation San Diego',
      'Spanish translation',
      'document translation',
      'legal translation',
    ],
  },
  'dual-citizenship': {
    title: 'Dual Citizenship Services San Diego & Tijuana | Larios Income Tax',
    description:
      'Expert assistance with dual citizenship applications. Navigate the complex process with our bilingual team serving San Diego and Tijuana.',
    keywords: [
      'dual citizenship',
      'dual citizenship application',
      'citizenship services',
      'Mexican citizenship',
      'US citizenship',
    ],
  },
  'us-citizenship': {
    title: 'U.S. Citizenship Services San Diego | Naturalization Help',
    description:
      'Complete U.S. citizenship and naturalization assistance. Preparation for citizenship test, application help, and interview coaching. Bilingual service.',
    keywords: [
      'US citizenship',
      'naturalization services',
      'citizenship test preparation',
      'naturalization interview',
      'citizenship application',
    ],
  },
  'global-entry-sentri': {
    title: 'Global Entry & SENTRI Application Services | Trusted Traveler Programs',
    description:
      'Professional assistance with Global Entry and SENTRI applications. Fast-track your border crossings. Expert guidance through the entire application process.',
    keywords: [
      'global entry',
      'SENTRI application',
      'trusted traveler program',
      'border crossing pass',
      'TSA precheck',
    ],
  },
  'e-file-rapid-refund': {
    title: 'E-File & Rapid Refund Services San Diego | Fast Tax Returns',
    description:
      'Fast electronic filing with rapid refund options. Get your tax refund in as little as 7-14 days. Secure, accurate, and convenient e-filing service.',
    keywords: [
      'e-file taxes',
      'rapid refund',
      'fast tax return',
      'electronic filing',
      'quick tax refund',
    ],
  },
  'tourist-visas': {
    title: 'Tourist Visa Services | U.S. Visitor Visa Assistance',
    description:
      'Expert assistance with U.S. tourist visa (B-2) applications. Interview preparation, documentation help, and application guidance. Bilingual service.',
    keywords: [
      'tourist visa',
      'visitor visa',
      'B-2 visa',
      'US visa application',
      'visa interview preparation',
    ],
  },
};

/**
 * Get service-specific SEO configuration
 */
function getServiceSeoConfig(service: Service): PageMetadata {
  const serviceUrl = `${SITE_URL}/services/${service.id}`;

  const metadata = SERVICE_METADATA[service.id] || {
    title: `${service.title} | Larios Income Tax and Immigration`,
    description: service.description,
    keywords: [service.title, 'San Diego', 'Tijuana', 'bilingual services'],
  };

  return {
    title: metadata.title,
    description: metadata.description,
    keywords: metadata.keywords,
    url: serviceUrl,
    image: `${SITE_URL}/assets/images/og-image.jpg`,
    type: 'website',
    locale: 'en_US',
    alternateLocales: [
      { hreflang: 'en-US', href: serviceUrl },
      { hreflang: 'es-MX', href: `${SITE_URL}/es/services/${service.id}` },
    ],
  };
}

function getServiceSeo(service: Service): PageSeo {
  return {
    metadata: getServiceSeoConfig(service),
    structuredData: [
      getServiceSchema(service),
      getBreadcrumbSchema([
        { name: 'Home', url: `${SITE_URL}/` },
        { name: 'Services', url: `${SITE_URL}/services` },
        { name: service.title, url: `${SITE_URL}/services/${service.id}` },
      ]),
    ],
  };
}

export function ServiceDetailPage() {
  const { id = '' } = useParams();
  const locale = useLocale();
  const t = useTranslate();
  const service = useMemo(() => getServiceById(id, locale) ?? null, [id, locale]);
  const phoneLink = BUSINESS_INFO.locations.us.contact.phoneLink;

  usePageSeo(useMemo(() => (service ? getServiceSeo(service) : null), [service]));

  if (!service) {
    return (
      <div className="service-detail-page">
        <div className="container">
          <p className="error-message">{t('serviceDetail.notFound')}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="service-detail-page">
      <div className="container">
        <h1 className="service-title">{service.title}</h1>

        <div className="service-layout">
          <div className="service-left">
            <div className="service-image-card">
              <img src={service.image} alt={service.title} />
            </div>

            <div className="service-description">
              <h2>{t('serviceDetail.aboutHeading')}</h2>
              <p>{service.description}</p>
            </div>
          </div>
          <div className="service-right">
            <div className="service-info-chips">
              <span className="service-chip">{service.duration}</span>
              <span className="service-chip">{service.consultation}</span>
            </div>

            <a
              className="book-now-button"
              href={phoneLink}
              aria-label={t('serviceDetail.callAriaLabel')}
            >
              <span>{t('serviceDetail.callButton')}</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
