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
import { LegalDocument } from '../../../shared/components/legal-document/LegalDocument';
import { getBreadcrumbSchema } from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { SeoText } from '../../../shared/models/seo.model';
import { TERMS, TERMS_EFFECTIVE_DATE } from '../terms.content';

const TERMS_SEO_TEXT: Record<Locale, SeoText> = {
  'en-US': {
    title: 'Terms and Conditions | Larios Income Tax & Immigration',
    description:
      'The terms for using the Larios Income Tax and Immigration website: general information, appointments, tax and immigration services, and your rights.',
    keywords: ['terms and conditions', 'terms of use', 'Larios Income Tax terms'],
  },
  'es-MX': {
    title: 'Términos y Condiciones | Larios Income Tax e Inmigración',
    description:
      'Los términos para usar el sitio web de Larios Income Tax and Immigration: información general, citas, servicios de impuestos e inmigración y sus derechos.',
    keywords: ['términos y condiciones', 'términos de uso', 'condiciones del sitio web'],
  },
};

function getTermsSeo(locale: Locale): PageSeo {
  return {
    metadata: {
      ...TERMS_SEO_TEXT[locale],
      url: getLocalizedUrl('/terms', locale),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale(locale),
      alternateLocales: getAlternateLocales('/terms'),
    },
    structuredData: [
      getBreadcrumbSchema([
        { name: translate(locale, 'nav.home'), url: getLocalizedUrl('/', locale) },
        { name: translate(locale, 'terms.title'), url: getLocalizedUrl('/terms', locale) },
      ]),
    ],
  };
}

export function TermsPage() {
  const locale = useLocale();
  const t = useTranslate();

  usePageSeo(useMemo(() => getTermsSeo(locale), [locale]));

  return (
    <LegalDocument
      title={t('terms.title')}
      effectiveDate={TERMS_EFFECTIVE_DATE}
      content={TERMS[locale]}
      contactHeading={t('terms.contactHeading')}
    />
  );
}
