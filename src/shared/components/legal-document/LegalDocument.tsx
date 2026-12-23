import { useLocale, useTranslate } from '../../../i18n/useLocale';
import { BUSINESS_INFO } from '../../constants/business-info.constants';
import type { LegalContent } from '../../models/legal-document.model';
import { formatEffectiveDate } from './format-effective-date';
import './LegalDocument.css';

interface LegalDocumentProps {
  title: string;
  /** ISO date the text took effect. */
  effectiveDate: string;
  content: LegalContent;
  contactHeading: string;
}

/** Layout of a legal page: title, effective date, sections and how to contact both offices. */
export function LegalDocument({
  title,
  effectiveDate,
  content,
  contactHeading,
}: LegalDocumentProps) {
  const locale = useLocale();
  const t = useTranslate();
  const { us, mexico } = BUSINESS_INFO.locations;

  return (
    <div className="legal-document">
      <div className="container">
        <h1>{title}</h1>
        <p className="effective-date">
          {t('legal.effectiveDate')}{' '}
          <time dateTime={effectiveDate}>{formatEffectiveDate(effectiveDate, locale)}</time>
        </p>
        {content.intro.map(paragraph => (
          <p key={paragraph}>{paragraph}</p>
        ))}

        {content.sections.map(section => (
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
          <h2>{contactHeading}</h2>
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
