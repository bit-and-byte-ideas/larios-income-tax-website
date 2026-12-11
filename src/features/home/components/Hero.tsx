import { Fragment } from 'react';
import { useTranslate } from '../../../i18n/useLocale';
import './Hero.css';

export function Hero() {
  const t = useTranslate();
  const titleLines = t('hero.title').split('\n');

  const scrollToServices = () => {
    document.getElementById('services-section')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="hero">
      <div className="hero-background"></div>
      <div className="hero-overlay"></div>
      <div className="hero-content">
        <h1 className="hero-title">
          {titleLines.map((line, index) => (
            <Fragment key={index}>
              {index > 0 && <br />}
              {line}
            </Fragment>
          ))}
        </h1>
        <button type="button" className="hero-button" onClick={scrollToServices}>
          <span>{t('hero.learnMore')}</span>
        </button>
      </div>
    </section>
  );
}
