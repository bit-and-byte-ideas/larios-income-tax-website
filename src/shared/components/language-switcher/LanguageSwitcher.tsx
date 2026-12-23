import { useLocation, useNavigate } from 'react-router';
import {
  getPageInLocale,
  localizePath,
  stripLocalePrefix,
  type Locale,
} from '../../../i18n/locales';
import { useLocale, useTranslate } from '../../../i18n/useLocale';
import './LanguageSwitcher.css';

interface Language {
  code: Locale;
  flagSrc: string;
  label: string;
}

const LANGUAGES: readonly Language[] = [
  { code: 'en-US', flagSrc: '/assets/images/us-flag.svg', label: 'English' },
  { code: 'es-MX', flagSrc: '/assets/images/mx-flag.svg', label: 'Español' },
];

/**
 * US / Mexico flag buttons. Switching keeps the current page:
 * `/services` <-> `/es/services`, `/` <-> `/es/`. A page that does not exist in the other
 * language goes to its fallback: `/appointments` -> `/es/contact`.
 */
export function LanguageSwitcher() {
  const currentLocale = useLocale();
  const t = useTranslate();
  const { pathname } = useLocation();
  const navigate = useNavigate();

  const switchLanguage = (language: Language) => {
    if (language.code === currentLocale) return;
    const page = getPageInLocale(stripLocalePrefix(pathname), language.code);
    navigate(localizePath(page, language.code));
  };

  return (
    <div className="language-switcher">
      {LANGUAGES.map(language => {
        const isCurrent = language.code === currentLocale;
        return (
          <button
            key={language.code}
            type="button"
            className={`language-button${isCurrent ? ' active' : ''}`}
            onClick={() => switchLanguage(language)}
            aria-label={`${t('language.switchTo')} ${language.label}`}
            disabled={isCurrent}
          >
            <img
              src={language.flagSrc}
              alt={language.label}
              width={60}
              height={36}
              decoding="async"
              className="flag-icon"
            />
          </button>
        );
      })}
    </div>
  );
}
