import styles from './ServicesSection.module.css';

export default function ServicesSection({ content, onSelectServiceType }) {
  return (
    <section id="services" className="ed-section ed-section--ruled" aria-labelledby="services-heading">
      <div className="ed-container">
        <header className={styles.heading}>
          <div className={styles.headingMain}>
            <p className="ed-eyebrow">{content.eyebrow}</p>
            <h2 id="services-heading" className={`ed-h1 ${styles.title}`}>{content.title}</h2>
          </div>
          <p className={`ed-body ${styles.intro}`}>{content.intro}</p>
        </header>

        <div className={styles.list}>
          {content.items.map((service) => (
            <article className={styles.row} key={service.number}>
              <span className={styles.number}>{service.number}</span>

              <div className={styles.identity}>
                <h3 className="ed-h3">{service.title}</h3>
                <p className={styles.capabilities}>{service.capabilities.join(' · ')}</p>
              </div>

              <p className={`ed-body ${styles.description}`}>{service.description}</p>

              <a
                className={styles.inquire}
                href="#contact"
                aria-label={`${content.inquireLabel}: ${service.title}`}
                onClick={() => onSelectServiceType(service.inquiryTypeId)}
              >
                <span className={styles.inquireText}>{content.inquireLabel}</span>
                <span className={styles.mark} aria-hidden="true">↗</span>
              </a>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
