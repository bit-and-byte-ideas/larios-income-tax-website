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
import { PRIVACY_EFFECTIVE_DATE, PRIVACY_POLICY } from '../privacy-policy.content';

const PRIVACY_SEO_TEXT: Record<Locale, SeoText> = {
  'en-US': {
    title: 'Privacy Policy | Larios Income Tax & Immigration',
    description:
      'How Larios Income Tax and Immigration handles your personal information, who we share it with, and the choices and rights you have.',
    keywords: ['privacy policy', 'personal information', 'Larios Income Tax privacy'],
  },
  'es-MX': {
    title: 'Aviso de Privacidad | Larios Income Tax e Inmigración',
    description:
      'Cómo trata Larios Income Tax and Immigration sus datos personales, con quién los comparte, y las opciones y los derechos ARCO que usted tiene.',
    keywords: ['aviso de privacidad', 'datos personales', 'derechos ARCO'],
  },
};

function getPrivacySeo(locale: Locale): PageSeo {
  return {
    metadata: {
      ...PRIVACY_SEO_TEXT[locale],
      url: getLocalizedUrl('/privacy', locale),
      image: `${SITE_URL}/assets/images/og-image.jpg`,
      type: 'website',
      locale: getOgLocale(locale),
      alternateLocales: getAlternateLocales('/privacy'),
    },
    structuredData: [
      getBreadcrumbSchema([
        { name: translate(locale, 'nav.home'), url: getLocalizedUrl('/', locale) },
        { name: translate(locale, 'privacy.title'), url: getLocalizedUrl('/privacy', locale) },
      ]),
    ],
  };
}

export function PrivacyPage() {
  const locale = useLocale();
  const t = useTranslate();

  usePageSeo(useMemo(() => getPrivacySeo(locale), [locale]));

  return (
    <LegalDocument
      title={t('privacy.title')}
      effectiveDate={PRIVACY_EFFECTIVE_DATE}
      content={PRIVACY_POLICY[locale]}
      contactHeading={t('privacy.contactHeading')}
    />
  );
}
