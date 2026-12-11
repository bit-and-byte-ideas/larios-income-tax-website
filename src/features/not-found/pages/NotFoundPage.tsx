import { Link } from 'react-router';
import { useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import './NotFoundPage.css';

/** Shown for URLs that match no route (the SPA fallback serves them with the app shell). */
export function NotFoundPage() {
  const t = useTranslate();
  const localize = useLocalizedPath();

  return (
    <div className="not-found-page">
      <div className="container">
        <h1 className="not-found-heading">{t('notFound.message')}</h1>
        <p>
          <Link to={localize('/')}>{t('notFound.backHome')}</Link>
        </p>
      </div>
    </div>
  );
}
