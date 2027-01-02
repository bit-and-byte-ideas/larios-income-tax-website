import { Link } from 'react-router';
import { AiImageNotice } from '../../../shared/components/ai-image-notice/AiImageNotice';
import {
  getFeaturedServices,
  SERVICE_IMAGE_SIZE,
} from '../../../shared/constants/services.constants';
import { useLocale, useLocalizedPath, useTranslate } from '../../../i18n/useLocale';
import './ServicesOverview.css';

/** Home page section with the featured services. */
export function ServicesOverview() {
  const locale = useLocale();
  const t = useTranslate();
  const localize = useLocalizedPath();
  const featuredServices = getFeaturedServices(locale);

  return (
    <section id="services-section" className="services section">
      <div className="container">
        <h2 className="services-overview-heading">{t('servicesOverview.heading')}</h2>
        <div className="services-grid">
          {featuredServices.map(service => (
            <Link
              key={service.id}
              to={localize(`/services/${service.id}`)}
              className="service-card"
            >
              <img
                src={service.image}
                srcSet={service.imageSrcSet}
                sizes="(max-width: 968px) 100vw, 320px"
                width={SERVICE_IMAGE_SIZE.width}
                height={SERVICE_IMAGE_SIZE.height}
                alt=""
                loading="lazy"
                decoding="async"
              />
              <div className="service-card-content">
                <h3 className="service-title">{service.title.toUpperCase()}</h3>
              </div>
            </Link>
          ))}
        </div>

        <AiImageNotice />

        <div className="services-description">
          <p>{t('servicesOverview.description')}</p>
        </div>

        <div className="services-action">
          <Link to={localize('/services')} className="services-button">
            <span>{t('servicesOverview.moreServices')}</span>
          </Link>
        </div>
      </div>
    </section>
  );
}
