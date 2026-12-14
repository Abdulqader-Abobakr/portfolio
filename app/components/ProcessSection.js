import styles from './ProcessSection.module.css';

export default function ProcessSection({ content }) {
  return (
    <section className="ed-section" aria-labelledby="process-heading">
      <div className="ed-container">
        <header className={styles.heading}>
          <div className={styles.headingMain}>
            <p className="ed-eyebrow">{content.eyebrow}</p>
            <h2 id="process-heading" className="ed-h1">{content.title}</h2>
          </div>
          <p className={`ed-body ${styles.intro}`}>{content.intro}</p>
        </header>

        <ol className={styles.timeline}>
          {content.steps.map((step) => (
            <li className={styles.step} key={step.number}>
              <span className={styles.number}>{step.number}</span>
              <h3 className={`ed-h3 ${styles.stepTitle}`}>{step.title}</h3>
              <p className={styles.summary}>{step.summary}</p>
              <p className={`ed-meta ${styles.detail}`}>{step.detail}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
