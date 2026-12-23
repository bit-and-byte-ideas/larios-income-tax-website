import { useMemo } from 'react';
import { Link, useParams } from 'react-router';
import {
  getAlternateLocales,
  getLocalizedUrl,
  getOgLocale,
} from '../../../core/seo/localized-urls';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import { isPageAvailable, type Locale } from '../../../i18n/locales';
import { translate } from '../../../i18n/translate';
import { BUSINESS_INFO } from '../../../shared/constants/business-info.constants';
import { ImmigrationDisclosure } from '../../../shared/components/immigration-disclosure/ImmigrationDisclosure';
import {
  getServiceById,
  SERVICE_IMAGE_SIZE,
  type ServiceId,
} from '../../../shared/constants/services.constants';
import {
  getBreadcrumbSchema,
  getServiceSchema,
} from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { PageMetadata, SeoText } from '../../../shared/models/seo.model';
import type { Service } from '../../../shared/models/service.model';
import { useLocale, useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import './ServiceDetailPage.css';

/** Service-specific SEO text in each locale. A missing service or locale is a type error. */
const SERVICE_METADATA: Record<ServiceId, Record<Locale, SeoText>> = {
  'tax-preparation': {
    'en-US': {
      title: 'Tax Preparation Services San Diego & Tijuana | Larios Income Tax',
      description:
        'Expert tax preparation for individuals and businesses. We look for the deductions and credits you qualify for. Bilingual service in San Diego and Tijuana. Free consultation available.',
      keywords: [
        'tax preparation San Diego',
        'income tax services',
        'tax filing San Diego',
        'bilingual tax help',
        'tax return preparation',
        'tax refund',
      ],
    },
    'es-MX': {
      title: 'Preparación de Impuestos en San Diego y Tijuana | Larios Income Tax',
      description:
        'Preparación experta de impuestos para personas y negocios. Buscamos las deducciones y los créditos a los que tiene derecho. Servicio bilingüe en San Diego y Tijuana. Consulta gratuita disponible.',
      keywords: [
        'preparación de impuestos San Diego',
        'preparación de impuestos Tijuana',
        'servicios de impuestos',
        'declaración de impuestos',
        'ayuda con impuestos bilingüe',
        'reembolso de impuestos',
      ],
    },
  },
  'immigration-services': {
    'en-US': {
      title: 'Immigration Services San Diego & Tijuana | Visas, Green Cards, Citizenship',
      description:
        'Bilingual help with immigration forms, including family petitions, green cards, naturalization, and DACA, in San Diego and Tijuana. We are not attorneys.',
      keywords: [
        'immigration services San Diego',
        'immigration services Tijuana',
        'visa assistance',
        'green card application',
        'naturalization help',
        'DACA services',
      ],
    },
    'es-MX': {
      title: 'Servicios de Inmigración en San Diego y Tijuana | Visas, Green Card, Ciudadanía',
      description:
        'Ayuda bilingüe con formularios de inmigración: peticiones familiares, green card, naturalización y DACA, en San Diego y Tijuana. No somos abogados.',
      keywords: [
        'servicios de inmigración San Diego',
        'servicios de inmigración Tijuana',
        'asistencia con visas',
        'solicitud de green card',
        'ayuda con la naturalización',
        'servicios de DACA',
      ],
    },
  },
  itins: {
    'en-US': {
      title: 'ITIN Application Services San Diego | Individual Taxpayer ID Number',
      description:
        'Professional ITIN application and renewal services. IRS-authorized Certifying Acceptance Agent. In most cases, no need to mail original documents. Bilingual assistance available.',
      keywords: [
        'ITIN application services',
        'ITIN San Diego',
        'individual taxpayer identification number',
        'ITIN renewal',
        'tax ID number',
      ],
    },
    'es-MX': {
      title: 'Trámite de ITIN en San Diego | Número de Identificación Personal del Contribuyente',
      description:
        'Solicitud y renovación de ITIN. Agente Certificador de Aceptación autorizado por el IRS: en la mayoría de los casos no necesita enviar sus documentos originales por correo. Atención bilingüe.',
      keywords: [
        'trámite de ITIN',
        'ITIN San Diego',
        'número de identificación personal del contribuyente',
        'renovación de ITIN',
        'número de identificación fiscal',
      ],
    },
  },
  translations: {
    'en-US': {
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
    'es-MX': {
      title: 'Traducciones Certificadas en San Diego y Tijuana | Larios Income Tax',
      description:
        'Traducciones certificadas profesionales de documentos legales, migratorios y más. Del inglés al español y del español al inglés. Entrega rápida.',
      keywords: [
        'traducciones certificadas',
        'traducción San Diego',
        'traducción al inglés',
        'traducción de documentos',
        'traducción legal',
      ],
    },
  },
  'dual-citizenship': {
    'en-US': {
      title: 'Dual Citizenship Services San Diego & Tijuana | Larios Income Tax',
      description:
        'Help with dual citizenship forms and documents from our bilingual team serving San Diego and Tijuana. We are not attorneys.',
      keywords: [
        'dual citizenship',
        'dual citizenship application',
        'citizenship services',
        'Mexican citizenship',
        'US citizenship',
      ],
    },
    'es-MX': {
      title: 'Doble Nacionalidad en San Diego y Tijuana | Larios Income Tax',
      description:
        'Ayuda con formularios y documentos de doble nacionalidad de nuestro equipo bilingüe en San Diego y Tijuana. No somos abogados.',
      keywords: [
        'doble nacionalidad',
        'solicitud de doble nacionalidad',
        'servicios de ciudadanía',
        'nacionalidad mexicana',
        'ciudadanía estadounidense',
      ],
    },
  },
  'us-citizenship': {
    'en-US': {
      title: 'U.S. Citizenship Services San Diego | Naturalization Help',
      description:
        'Help with U.S. citizenship and naturalization forms, documents, and civics test practice. Bilingual service. We are not attorneys.',
      keywords: [
        'US citizenship',
        'naturalization services',
        'citizenship test preparation',
        'naturalization interview',
        'citizenship application',
      ],
    },
    'es-MX': {
      title: 'Ciudadanía Estadounidense en San Diego | Ayuda con la Naturalización',
      description:
        'Ayuda con los formularios y documentos de ciudadanía y naturalización en Estados Unidos, y práctica para el examen de educación cívica. Servicio bilingüe. No somos abogados.',
      keywords: [
        'ciudadanía estadounidense',
        'servicios de naturalización',
        'preparación para el examen de ciudadanía',
        'entrevista de naturalización',
        'solicitud de ciudadanía',
      ],
    },
  },
  'global-entry-sentri': {
    'en-US': {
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
    'es-MX': {
      title: 'Trámite de Global Entry y SENTRI | Programas de Viajero Confiable',
      description:
        'Asistencia profesional con solicitudes de Global Entry y SENTRI. Cruce la frontera más rápido. Le guiamos durante todo el proceso de solicitud.',
      keywords: [
        'Global Entry',
        'solicitud de SENTRI',
        'programa de viajero confiable',
        'pase para cruzar la frontera',
        'TSA PreCheck',
      ],
    },
  },
  'e-file-rapid-refund': {
    'en-US': {
      title: 'E-File & Refund Advance Loans San Diego | Larios Income Tax',
      description:
        'Electronic tax filing with Direct Deposit of your refund. Refund advance loans from a financial institution for taxpayers who qualify.',
      keywords: [
        'e-file taxes',
        'refund advance loan',
        'electronic filing',
        'direct deposit tax refund',
      ],
    },
    'es-MX': {
      title: 'Declaración Electrónica y Préstamos de Anticipo de Reembolso | Larios Income Tax',
      description:
        'Declaración electrónica de impuestos con Depósito Directo de su reembolso. Préstamos de anticipo de reembolso de una institución financiera para contribuyentes que califiquen.',
      keywords: [
        'declaración electrónica de impuestos',
        'préstamo de anticipo de reembolso',
        'e-file',
        'depósito directo de reembolso',
      ],
    },
  },
  'tourist-visas': {
    'en-US': {
      title: 'Tourist Visa Services | U.S. Visitor Visa Assistance',
      description:
        'Help with U.S. tourist visa (B-2) application forms, documents, and appointment scheduling. Bilingual service. We are not attorneys.',
      keywords: [
        'tourist visa',
        'visitor visa',
        'B-2 visa',
        'US visa application',
        'visa interview preparation',
      ],
    },
    'es-MX': {
      title: 'Visas de Turista | Asistencia con la Visa de Visitante de EE. UU.',
      description:
        'Ayuda con los formularios, los documentos y las citas para solicitar la visa de turista (B-2) de Estados Unidos. Servicio bilingüe. No somos abogados.',
      keywords: [
        'visa de turista',
        'visa de visitante',
        'visa B-2',
        'solicitud de visa americana',
        'preparación para la entrevista de visa',
      ],
    },
  },
};

/**
 * Get service-specific SEO configuration
 */
function getServiceSeoConfig(service: Service, locale: Locale): PageMetadata {
  const path = `/services/${service.id}`;

  return {
    // `service` comes from the catalog (getServiceById), so its id is a ServiceId.
    ...SERVICE_METADATA[service.id as ServiceId][locale],
    url: getLocalizedUrl(path, locale),
    image: `${SITE_URL}/assets/images/og-image.jpg`,
    type: 'website',
    locale: getOgLocale(locale),
    alternateLocales: getAlternateLocales(path),
  };
}

function getServiceSeo(service: Service, locale: Locale): PageSeo {
  return {
    metadata: getServiceSeoConfig(service, locale),
    structuredData: [
      getServiceSchema(service),
      getBreadcrumbSchema([
        { name: translate(locale, 'nav.home'), url: getLocalizedUrl('/', locale) },
        { name: translate(locale, 'nav.services'), url: getLocalizedUrl('/services', locale) },
        { name: service.title, url: getLocalizedUrl(`/services/${service.id}`, locale) },
      ]),
    ],
  };
}

export function ServiceDetailPage() {
  const { id = '' } = useParams();
  const locale = useLocale();
  const t = useTranslate();
  const localize = useLocalizedPath();
  const service = useMemo(() => getServiceById(id, locale) ?? null, [id, locale]);
  const phoneLink = BUSINESS_INFO.locations.us.contact.phoneLink;

  usePageSeo(
    useMemo(() => (service ? getServiceSeo(service, locale) : null), [service, locale]),
  );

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
              <img
                src={service.image}
                srcSet={service.imageSrcSet}
                sizes="(max-width: 768px) 100vw, 680px"
                width={SERVICE_IMAGE_SIZE.width}
                height={SERVICE_IMAGE_SIZE.height}
                alt={service.imageAlt}
                decoding="async"
              />
            </div>

            {service.immigration && <ImmigrationDisclosure />}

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

            <div className="service-actions">
              {isPageAvailable('/appointments', locale) && (
                <Link className="book-online-button" to={localize('/appointments')}>
                  <span>{t('serviceDetail.bookButton')}</span>
                </Link>
              )}
              <a className="book-now-button" href={phoneLink}>
                <span>{t('serviceDetail.callButton')}</span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
