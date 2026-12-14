import Image from 'next/image';
import { buildWhatsappUrl, siteContent } from '../data/siteContent';
import styles from './HeroSection.module.css';

const HERO_PORTRAITS = [
  { locale: 'en', src: siteContent.en.hero.portraitSrc },
  { locale: 'ar', src: siteContent.ar.hero.portraitSrc },
];

export default function HeroSection({ content, language = 'en', whatsappPrefill }) {
  return (
    <section id="home" className={`ed-container ${styles.hero}`} aria-labelledby="hero-heading">
      <div className={styles.copy}>
        <p className={`ed-eyebrow ${styles.byline}`}>{content.byline}</p>
        <h1 id="hero-heading" className={`ed-display ${styles.title}`}>{content.title}</h1>
        <p className={`ed-lead ${styles.intro}`}>{content.intro}</p>

        <div className={styles.actions}>
          <a className="ed-btn ed-btn--primary" href="#contact">
            <span>{content.primaryCta}</span>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>
          <a
            className="ed-link"
            href={buildWhatsappUrl(whatsappPrefill)}
            target="_blank"
            rel="noreferrer"
          >
            <span>{content.secondaryCta}</span>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </a>
        </div>

        <p className={`ed-status ${styles.availability}`}>{content.availability}</p>
      </div>

      <div className={styles.portraitFrame}>
        <div className={styles.portraitPlate} aria-hidden="true" />
        <div className={styles.portraitFigure}>
          <div className={styles.portraitMotion}>
            {HERO_PORTRAITS.map((portrait) => {
              const isActive = portrait.locale === language;
              return (
                <Image
                  key={portrait.locale}
                  src={portrait.src}
                  alt={isActive ? content.portraitAlt : ''}
                  aria-hidden={!isActive}
                  width={410}
                  height={672}
                  preload={portrait.locale === 'en'}
                  loading={portrait.locale === 'en' ? undefined : 'eager'}
                  fetchPriority={isActive ? 'high' : 'low'}
                  sizes="(max-width: 700px) 74vw, (max-width: 1100px) 36vw, 416px"
                  className={`${styles.portraitImg} ${
                    isActive ? styles.portraitActive : styles.portraitHidden
                  }`}
                />
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
