import { useMemo } from 'react';
import { usePageSeo, type PageSeo } from '../../../core/seo/usePageSeo';
import {
  getMexicoLocalBusinessSchema,
  getOrganizationSchema,
  getUSLocalBusinessSchema,
  getWebSiteSchema,
} from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import { Hero } from '../components/Hero';
import { ServicesOverview } from '../components/ServicesOverview';
import { ContactSection } from '../components/ContactSection';

function getHomeSeo(): PageSeo {
  return {
    metadata: {
      title: 'Larios Income Tax & Immigration | San Diego & Tijuana | Bilingual Services',
      description:
        'Professional bilingual tax preparation and immigration services in San Diego, CA and Tijuana, Mexico. Expert ITIN applications, citizenship assistance, translations, and tax filing. Free consultation available.',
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
        'immigration attorney',
        'tax office near me',
      ],
      url: `${SITE_URL}/`,
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: 'en_US',
      alternateLocales: [
        { hreflang: 'en-US', href: `${SITE_URL}/` },
        { hreflang: 'es-MX', href: `${SITE_URL}/es/` },
      ],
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
  usePageSeo(useMemo(() => getHomeSeo(), []));

  return (
    <>
      <Hero />
      <ServicesOverview />
      <ContactSection />
    </>
  );
}
