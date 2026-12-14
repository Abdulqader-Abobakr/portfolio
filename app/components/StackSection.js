import styles from './StackSection.module.css';

const PURE_LATIN = /^[A-Za-z0-9\s.#+&/-]+$/;

export default function StackSection({ content }) {
  return (
    <section id="stack" className="ed-section ed-band-surface ed-section--ruled" aria-labelledby="stack-heading">
      <div className="ed-container">
        <header className={styles.heading}>
          <div className={styles.headingMain}>
            <p className="ed-eyebrow">{content.eyebrow}</p>
            <h2 id="stack-heading" className="ed-h1">{content.title}</h2>
          </div>
          <p className={`ed-body ${styles.intro}`}>{content.intro}</p>
        </header>

        <div className={styles.rows}>
          {content.groups.map((group) => (
            <div className={styles.row} key={group.number}>
              <span className={styles.number}>{group.number}</span>
              <h3 className={`ed-h3 ${styles.groupTitle}`}>{group.title}</h3>
              <ul className={styles.tagList}>
                {group.items.map((item) => {
                  const isLatin = PURE_LATIN.test(item);
                  return (
                    <li
                      key={item}
                      className={`${styles.tag} ${isLatin ? styles.tagLatin : ''}`}
                      lang={isLatin ? 'en' : undefined}
                    >
                      {item}
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
