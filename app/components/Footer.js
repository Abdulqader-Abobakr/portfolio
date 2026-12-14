import {
  CONTACT_EMAIL,
  CV_PATH,
  GITHUB_HANDLE,
  GITHUB_URL,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsappUrl,
} from '../data/siteContent';
import styles from './Footer.module.css';

export default function Footer({ content, navItems, fullName, monogram, whatsappPrefill }) {
  return (
    <footer className={`ed-band-inverted ${styles.footer}`}>
      <div className="ed-container">
        <div className={styles.top}>
          <div className={styles.identity}>
            <a className={styles.wordmark} href="#home">
              <span className={styles.monogram} aria-hidden="true">{monogram}</span>
              <span className={styles.fullName}>{fullName}</span>
            </a>
            <p className={styles.roleLine}>{content.roleLine}</p>
          </div>

          <div className={styles.column}>
            <p className={styles.columnHeading}>{content.navHeading}</p>
            <nav className={styles.navList} aria-label={content.navHeading}>
              {navItems.map((item) => (
                <a className={styles.footerLink} key={item.id} href={`#${item.id}`}>
                  {item.label}
                </a>
              ))}
            </nav>
          </div>

          <div className={styles.column}>
            <p className={styles.columnHeading}>{content.contactHeading}</p>
            <div className={styles.contactList}>
              <a className={`${styles.footerLink} ${styles.contactLink}`} href={`mailto:${CONTACT_EMAIL}`}>
                <svg
                  className={styles.contactIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <rect x="3" y="5" width="18" height="14" rx="1.5" />
                  <path d="m3.5 6.5 8.5 6 8.5-6" />
                </svg>
                <span className={styles.ltrValue}>{CONTACT_EMAIL}</span>
              </a>

              <a
                className={`${styles.footerLink} ${styles.contactLink}`}
                href={buildWhatsappUrl(whatsappPrefill)}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className={styles.contactIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1-3.3A8.5 8.5 0 1 1 20 11.5Z" />
                  <path d="M9.5 9.2c.2-.4.4-.4.7-.4h.5c.2 0 .4.1.5.4l.7 1.6c.1.2.1.5-.1.7l-.5.5c.5 1 1.4 1.9 2.4 2.4l.5-.5c.2-.2.5-.2.7-.1l1.6.7c.3.1.4.3.4.5v.5c0 .3 0 .5-.4.7-.5.3-1.4.5-2.6 0-1.5-.6-3.7-2.6-4.4-4.4-.5-1.2-.3-2.1 0-2.6Z" />
                </svg>
                <span className={styles.ltrValue}>{WHATSAPP_NUMBER_DISPLAY}</span>
              </a>

              <a
                className={`${styles.footerLink} ${styles.contactLink}`}
                href={GITHUB_URL}
                target="_blank"
                rel="noreferrer"
              >
                <svg
                  className={styles.contactIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M9 19c-4.5 1.4-4.5-2.4-6-3m12 6v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12.3 12.3 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21" />
                </svg>
                <span className={styles.ltrValue}>{GITHUB_HANDLE}</span>
              </a>

              <a
                className={`${styles.footerLink} ${styles.contactLink}`}
                href={CV_PATH}
                download="Abdulqader-Al-Shakliah-CV.pdf"
              >
                <svg
                  className={styles.contactIcon}
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <path d="M14 3H7a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8Z" />
                  <path d="M14 3v5h5" />
                  <path d="M12 12v5" />
                  <path d="m9.5 14.5 2.5 2.5 2.5-2.5" />
                </svg>
                <span>{content.downloadCv}</span>
              </a>
            </div>
          </div>
        </div>

        <div className={styles.bottom}>
          <p className={styles.copyright}>{content.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
