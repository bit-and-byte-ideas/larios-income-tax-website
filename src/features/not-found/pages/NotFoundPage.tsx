import { Link } from 'react-router';
import { useNoIndex } from '../../../core/seo/useNoIndex';
import { BUSINESS_INFO } from '../../../shared/constants/business-info.constants';
import { useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import './NotFoundPage.css';

/** Shown for URLs that match no route (the SPA fallback serves them with the app shell). */
export function NotFoundPage() {
  const t = useTranslate();
  const localize = useLocalizedPath();

  useNoIndex(`${t('notFound.message')} | ${BUSINESS_INFO.name}`);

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
