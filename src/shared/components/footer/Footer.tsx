import { Link } from 'react-router';
import { BUSINESS_INFO, getCopyright } from '../../constants/business-info.constants';
import { useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import { PhoneIcon } from '../icons';
import './Footer.css';

function LocationIcon() {
  return (
    <svg
      className="footer-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7zm0 9.5c-1.38 0-2.5-1.12-2.5-2.5s1.12-2.5 2.5-2.5 2.5 1.12 2.5 2.5-1.12 2.5-2.5 2.5z" />
    </svg>
  );
}

function EmailIcon() {
  return (
    <svg
      className="footer-icon"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M20 4H4c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V6c0-1.1-.9-2-2-2zm0 4l-8 5-8-5V6l8 5 8-5v2z" />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      className="footer-icon footer-icon--whatsapp"
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden="true"
    >
      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946.003-6.556 5.338-11.891 11.893-11.891 3.181.001 6.167 1.24 8.413 3.488 2.245 2.248 3.481 5.236 3.48 8.414-.003 6.557-5.338 11.892-11.893 11.892-1.99-.001-3.951-.5-5.688-1.448l-6.305 1.654zm6.597-3.807c1.676.995 3.276 1.591 5.392 1.592 5.448 0 9.886-4.434 9.889-9.885.002-5.462-4.415-9.89-9.881-9.892-5.452 0-9.887 4.434-9.889 9.884-.001 2.225.651 3.891 1.746 5.634l-.999 3.648 3.742-.981zm11.387-5.464c-.074-.124-.272-.198-.57-.347-.297-.149-1.758-.868-2.031-.967-.272-.099-.47-.149-.669.149-.198.297-.768.967-.941 1.165-.173.198-.347.223-.644.074-.297-.149-1.255-.462-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.297-.347.446-.521.151-.172.2-.296.3-.495.099-.198.05-.372-.025-.521-.075-.148-.669-1.611-.916-2.206-.242-.579-.487-.501-.669-.51l-.57-.01c-.198 0-.52.074-.792.372s-1.04 1.016-1.04 2.479 1.065 2.876 1.213 3.074c.149.198 2.095 3.2 5.076 4.487.709.306 1.263.489 1.694.626.712.226 1.36.194 1.872.118.571-.085 1.758-.719 2.006-1.413.248-.695.248-1.29.173-1.414z" />
    </svg>
  );
}

export function Footer() {
  const t = useTranslate();
  const localize = useLocalizedPath();
  const usLocation = BUSINESS_INFO.locations.us;
  const mexicoLocation = BUSINESS_INFO.locations.mexico;
  const whatsapp = mexicoLocation.whatsapp;

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="container">
          <div className="footer-brand">
            <span className="footer-brand-name">{t('footer.companyName')}</span>
          </div>
          <div className="footer-content">
            <div className="footer-location">
              <h3 className="footer-location-title">{t('footer.usHeading')}</h3>

              <div className="footer-contact-item">
                <LocationIcon />
                <span>{usLocation.address.formattedShort}</span>
              </div>

              <div className="footer-contact-item">
                <EmailIcon />
                <a href={usLocation.contact.emailLink}>{usLocation.contact.email}</a>
              </div>

              <div className="footer-contact-item">
                <PhoneIcon className="footer-icon" />
                <a href={usLocation.contact.phoneLink}>{usLocation.contact.phoneFormatted}</a>
              </div>
            </div>

            <div className="footer-divider" aria-hidden="true"></div>

            <div className="footer-location">
              <h3 className="footer-location-title">{t('footer.mexicoHeading')}</h3>

              <div className="footer-contact-item">
                <LocationIcon />
                <span>{mexicoLocation.address.formatted}</span>
              </div>

              <div className="footer-contact-item">
                <EmailIcon />
                <a href={mexicoLocation.contact.emailLink}>{mexicoLocation.contact.email}</a>
              </div>

              <div className="footer-contact-item">
                <PhoneIcon className="footer-icon" />
                <span className="footer-phone-list">
                  {(mexicoLocation.additionalPhones ?? []).slice(0, 2).map(phone => (
                    <a key={phone.link} href={phone.link}>
                      {phone.formatted}
                    </a>
                  ))}
                </span>
              </div>

              {whatsapp && (
                <div className="footer-contact-item">
                  <WhatsAppIcon />
                  <span>
                    <span>{t('footer.whatsapp')}</span>{' '}
                    <a href={whatsapp.link} target="_blank" rel="noopener noreferrer">
                      {whatsapp.formatted}
                    </a>
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="container">
          <p className="footer-disclosure">{t('legal.immigrationDisclosure')}</p>
          <nav className="footer-legal" aria-label={t('footer.legalLabel')}>
            <Link to={localize('/privacy')}>{t('privacy.title')}</Link>
            <Link to={localize('/terms')}>{t('terms.title')}</Link>
          </nav>
          <p>{getCopyright()}</p>
        </div>
      </div>
    </footer>
  );
}
