import { useMemo } from 'react';
import {
  getAlternateLocales,
  getLocalizedUrl,
  getOgLocale,
} from '../../../core/seo/localized-urls';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import type { Locale } from '../../../i18n/locales';
import { useLocale } from '../../../i18n/useLocale';
import {
  getMexicoLocalBusinessSchema,
  getOrganizationSchema,
  getUSLocalBusinessSchema,
  getWebSiteSchema,
} from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { SeoText } from '../../../shared/models/seo.model';
import { Hero } from '../components/Hero';
import { ServicesOverview } from '../components/ServicesOverview';
import { ContactSection } from '../components/ContactSection';

const HOME_SEO_TEXT: Record<Locale, SeoText> = {
  'en-US': {
    title: 'Larios Income Tax & Immigration | San Diego & Tijuana',
    description:
      'Bilingual tax preparation and immigration services in San Diego, CA and Tijuana, Mexico: ITINs, citizenship, translations and tax filing. Free consultation.',
    keywords: [
      'income tax services San Diego',
      'immigration services San Diego',
      'bilingual tax services',
      'tax preparation Tijuana',
      'ITIN application services',
      'San Diego tax help',
      'visa assistance',
      'citizenship services',
      'translation services',
      'income tax preparation',
      'immigration forms help',
      'tax office near me',
    ],
  },
  'es-MX': {
    title: 'Larios Income Tax e Inmigración | San Diego y Tijuana',
    description:
      'Preparación de impuestos e inmigración bilingüe en San Diego y Tijuana, México: ITIN, ciudadanía, traducciones y declaraciones. Consulta gratuita.',
    keywords: [
      'servicios de impuestos San Diego',
      'servicios de inmigración San Diego',
      'servicios de impuestos bilingües',
      'preparación de impuestos Tijuana',
      'trámite de ITIN',
      'ayuda con impuestos San Diego',
      'asistencia con visas',
      'servicios de ciudadanía',
      'servicios de traducción',
      'declaración de impuestos',
      'servicios de inmigración Tijuana',
      'oficina de impuestos cerca de mí',
    ],
  },
};

function getHomeSeo(locale: Locale): PageSeo {
  return {
    metadata: {
      ...HOME_SEO_TEXT[locale],
      url: getLocalizedUrl('/', locale),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale(locale),
      alternateLocales: getAlternateLocales('/'),
    },
    // Geographic metadata for local SEO
    geo: {
      region: 'US-CA',
      placename: 'San Diego',
      latitude: 32.757883,
      longitude: -117.105243,
    },
    structuredData: [
      getOrganizationSchema(),
      getWebSiteSchema(),
      getUSLocalBusinessSchema(),
      getMexicoLocalBusinessSchema(),
    ],
  };
}

export function HomePage() {
  const locale = useLocale();

  usePageSeo(useMemo(() => getHomeSeo(locale), [locale]));

  return (
    <>
      <Hero />
      <ServicesOverview />
      <ContactSection />
    </>
  );
}
