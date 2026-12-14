import { CV_PATH } from '../data/siteContent';
import styles from './AboutSection.module.css';

export default function AboutSection({ content }) {
  return (
    <section id="about" className="ed-section ed-band-surface ed-section--ruled" aria-labelledby="about-heading">
      <div className={`ed-container ${styles.grid}`}>
        <header className={styles.aside}>
          <p className="ed-eyebrow">{content.eyebrow}</p>
          <h2 id="about-heading" className="ed-h1">{content.title}</h2>
          <p className={`ed-meta ${styles.caption}`}>{content.caption}</p>
          <a
            className={`ed-link ${styles.cvLink}`}
            href={CV_PATH}
            download="Abdulqader-Al-Shakliah-CV.pdf"
          >
            <span>{content.downloadCv}</span>
            <span aria-hidden="true">↓</span>
          </a>
        </header>

        <div className={styles.main}>
          <p className="ed-statement">{content.statement}</p>
          <p className={`ed-body ${styles.body}`}>{content.body}</p>

          <dl className={styles.principles}>
            {content.principles.map((item) => (
              <div className={styles.principle} key={item.title}>
                <dt className={styles.principleTitle}>{item.title}</dt>
                <dd className={`ed-body ${styles.principleDetail}`}>{item.detail}</dd>
              </div>
            ))}
          </dl>
        </div>
      </div>
    </section>
  );
}
