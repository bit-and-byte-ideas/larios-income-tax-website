import { NavLink } from 'react-router';
import { BUSINESS_INFO } from '../../constants/business-info.constants';
import { isPageAvailable } from '../../../i18n/locales';
import { useLocale, useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import { LanguageSwitcher } from '../language-switcher/LanguageSwitcher';
import { FacebookIcon, InstagramIcon } from '../icons';
import './Header.css';

const navClass = ({ isActive }: { isActive: boolean }) =>
  `nav-button${isActive ? ' active-link' : ''}`;

export function Header() {
  const locale = useLocale();
  const t = useTranslate();
  const localize = useLocalizedPath();
  const socialMediaLinks = BUSINESS_INFO.socialMedia;
  // Spanish visitors see the Mexico office, English visitors the US office.
  const currentLocation =
    locale === 'es-MX' ? BUSINESS_INFO.locations.mexico : BUSINESS_INFO.locations.us;

  return (
    <header className="site-header">
      {/* Top section: logo */}
      <div className="header-top">
        <div className="header-top-content">
          {/* width and height reserve the logo's space, so the page does not jump when it loads. */}
          <img
            src="/assets/images/larios_header_logo_transparent.avif"
            srcSet="/assets/images/larios_header_logo_transparent-600.avif 600w, /assets/images/larios_header_logo_transparent-1200.avif 1200w, /assets/images/larios_header_logo_transparent.avif 1728w"
            sizes="(max-width: 640px) 300px, (max-width: 968px) 400px, (max-width: 1200px) 500px, 600px"
            width={1728}
            height={340}
            decoding="async"
            alt={`${BUSINESS_INFO.name} Logo`}
            className="header-logo-icon"
          />
        </div>
      </div>

      {/* Bottom section: navigation and contact */}
      <div className="header-bottom">
        <div className="header-bottom-content">
          <nav className="main-nav">
            <NavLink to={localize('/')} end className={navClass}>
              {t('nav.home')}
            </NavLink>
            <NavLink to={localize('/services')} className={navClass}>
              {t('nav.services')}
            </NavLink>
            {isPageAvailable('/appointments', locale) && (
              <NavLink to={localize('/appointments')} className={navClass}>
                {t('nav.bookOnline')}
              </NavLink>
            )}
            <NavLink to={localize('/contact')} className={navClass}>
              {t('nav.contact')}
            </NavLink>
          </nav>

          <div className="header-contact">
            <LanguageSwitcher />
            <a href={currentLocation.contact.emailLink} className="contact-link email-link">
              {currentLocation.contact.email.toUpperCase()}
            </a>
            <a href={currentLocation.contact.phoneLink} className="contact-link">
              {currentLocation.contact.phoneFormatted}
            </a>
            <a
              href={socialMediaLinks.facebook}
              target="_blank"
              rel="noopener"
              aria-label={t('social.facebookAriaLabel')}
              className="social-button"
            >
              <span className="social-button-icon">
                <FacebookIcon />
              </span>
            </a>
            <a
              href={socialMediaLinks.instagram}
              target="_blank"
              rel="noopener"
              aria-label={t('social.instagramAriaLabel')}
              className="social-button"
            >
              <span className="social-button-icon">
                <InstagramIcon />
              </span>
            </a>
          </div>
        </div>
      </div>
    </header>
  );
}
