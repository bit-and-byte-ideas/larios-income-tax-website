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
import { BUSINESS_INFO } from '../../../shared/constants/business-info.constants';
import { getBreadcrumbSchema } from '../../../shared/constants/seo-schema.constants';
import { SITE_URL } from '../../../shared/constants/site.constants';
import type { SeoText } from '../../../shared/models/seo.model';
import {
  formatEffectiveDate,
  PRIVACY_EFFECTIVE_DATE,
  PRIVACY_POLICY,
} from '../privacy-policy.content';
import './PrivacyPage.css';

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
  const policy = PRIVACY_POLICY[locale];
  const { us, mexico } = BUSINESS_INFO.locations;

  usePageSeo(useMemo(() => getPrivacySeo(locale), [locale]));

  return (
    <div className="privacy-page">
      <div className="container">
        <h1>{t('privacy.title')}</h1>
        <p className="effective-date">
          {t('privacy.effectiveDate')}{' '}
          <time dateTime={PRIVACY_EFFECTIVE_DATE}>{formatEffectiveDate(locale)}</time>
        </p>
        {policy.intro.map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {policy.sections.map(section => (
          <section key={section.id} id={section.id}>
            <h2>{section.heading}</h2>
            {section.paragraphs.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            {section.items && (
              <ul>
                {section.items.map(item => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
            {section.closing?.map(paragraph => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </section>
        ))}

        <section id="contact">
          <h2>{t('privacy.contactHeading')}</h2>
          <p>{BUSINESS_INFO.nameFull}</p>
          {[us, mexico].map(office => (
            <address key={office.name}>
              {office.address.formattedShort}
              <br />
              <a href={office.contact.emailLink}>{office.contact.email}</a>
              <br />
              <a href={office.contact.phoneLink}>{office.contact.phoneFormatted}</a>
            </address>
          ))}
        </section>
      </div>
    </div>
  );
}
