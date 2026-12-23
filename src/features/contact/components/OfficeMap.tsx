import { useState } from 'react';
import { useTranslate } from '../../../i18n/useLocale';
import { getMapLink, getSafeMapSrc } from '../location-data';
import './OfficeMap.css';

interface OfficeMapProps {
  address: string;
  mapSrc: string;
}

/**
 * The office's Google Maps embed, loaded only after the visitor asks for it, so Google receives
 * nothing (IP address, cookies) before then. The choice is not stored: it lasts for the visit
 * to the page.
 */
export function OfficeMap({ address, mapSrc }: OfficeMapProps) {
  const t = useTranslate();
  const [isShown, setIsShown] = useState(false);

  if (isShown) {
    return (
      <div className="office-map">
        <iframe
          src={getSafeMapSrc(mapSrc)}
          title={address}
          allowFullScreen
          referrerPolicy="strict-origin-when-cross-origin"
        ></iframe>
      </div>
    );
  }

  return (
    <div className="office-map office-map--consent">
      <p>{t('contactPage.mapNotice')}</p>
      <button type="button" className="show-map-button" onClick={() => setIsShown(true)}>
        {t('contactPage.showMap')}
      </button>
      <a href={getMapLink(address)} target="_blank" rel="noopener noreferrer">
        {t('contactPage.openMap')} {t('contactPage.newTab')}
      </a>
    </div>
  );
}
