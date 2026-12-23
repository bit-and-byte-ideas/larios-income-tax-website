import { useTranslate } from '../../../i18n/useLocale';
import './ImmigrationDisclosure.css';

/**
 * The "we are not attorneys" statement California requires in advertising for immigration
 * consultant services, in the language of the page (Bus. & Prof. Code section 22442.2).
 */
export function ImmigrationDisclosure() {
  const t = useTranslate();
  return <p className="immigration-disclosure">{t('legal.immigrationDisclosure')}</p>;
}
