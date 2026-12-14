import styles from './ExperienceSection.module.css';

export default function ExperienceSection({ content }) {
  return (
    <section id="experience" className="ed-section--compact" aria-labelledby="experience-heading">
      <div className={`ed-container ${styles.grid}`}>
        <header className={styles.aside}>
          <p className="ed-eyebrow">{content.eyebrow}</p>
          <h2 id="experience-heading" className="ed-h2">{content.title}</h2>
        </header>

        <div className={styles.list}>
          {content.items.map((item) => (
            <article className={styles.entry} key={item.role}>
              <div className={styles.entryTop}>
                <div>
                  <h3 className="ed-h3">{item.role}</h3>
                  <p className={`ed-meta ${styles.org}`}>{item.organization}</p>
                </div>
                <span className={styles.period}>{item.period}</span>
              </div>

              <p className={`ed-body ${styles.summary}`}>{item.summary}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
