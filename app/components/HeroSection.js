import Image from 'next/image';
import { buildWhatsappUrl } from '../data/siteContent';
import styles from './HeroSection.module.css';

export default function HeroSection({ content, whatsappPrefill }) {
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
            <Image
              src={content.portraitSrc}
              alt={content.portraitAlt}
              width={410}
              height={672}
              preload
              fetchPriority="high"
              sizes="(max-width: 700px) 74vw, (max-width: 1100px) 36vw, 416px"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
