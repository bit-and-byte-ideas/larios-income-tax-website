import { useTranslate } from '../../../i18n/useLocale';
import './AiImageNotice.css';

/**
 * Says that the service images are made with artificial intelligence and show no real person,
 * in the language of the page. California requires this disclosure in advertising that
 * features a "synthetic performer" (SB 1050, in force since January 1, 2027). Show it next to
 * the service images; see docs/guides/compliance.md.
 */
export function AiImageNotice() {
  const t = useTranslate();
  return <p className="ai-image-notice">{t('legal.aiImageDisclosure')}</p>;
}
