import { useCallback, useContext } from 'react';
import { LocaleContext } from './locale-context';
import { localizePath } from './locales';
import { translate, type MessageKey } from './translate';

/** The locale of the page being rendered (`en-US` or `es-MX`). */
export function useLocale() {
  return useContext(LocaleContext);
}

/** Returns `t(key)`, which looks up a UI string in the current locale. */
export function useTranslate() {
  const locale = useLocale();
  return useCallback((key: MessageKey) => translate(locale, key), [locale]);
}

/** Returns a function that turns an app path (`/services`) into a URL in the current locale. */
export function useLocalizedPath() {
  const locale = useLocale();
  return useCallback((path: string) => localizePath(path, locale), [locale]);
}
