'use client';

import { useEffect, useRef, useState } from 'react';
import styles from './Navbar.module.css';

export default function Navbar({
  content,
  language,
  theme,
  activeSection,
  onSelectSection,
  onSelectLanguage,
  onToggleTheme,
}) {
  const [menuOpen, setMenuOpen] = useState(false);
  const headerRef = useRef(null);
  const menuButtonRef = useRef(null);

  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    function handlePointerDown(event) {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setMenuOpen(false);
      }
    }

    function handleResize() {
      if (window.innerWidth > 980) {
        setMenuOpen(false);
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    document.addEventListener('pointerdown', handlePointerDown);
    window.addEventListener('resize', handleResize);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('pointerdown', handlePointerDown);
      window.removeEventListener('resize', handleResize);
    };
  }, [menuOpen]);

  function handleNavClick(id) {
    setMenuOpen(false);
    onSelectSection(id);
  }

  return (
    <header ref={headerRef} className={styles.shell}>
      <nav className={`ed-container ${styles.nav}`} aria-label={content.navLabel}>
        <a
          className={styles.wordmark}
          href="#home"
          aria-label={content.homeAria}
          onClick={() => handleNavClick('home')}
        >
          <span className={styles.monogram} aria-hidden="true">
            {content.monogram}
          </span>
          <span className={styles.name}>{content.brandShort}</span>
        </a>

        <div id="primary-navigation" className={`${styles.links} ${menuOpen ? styles.linksOpen : ''}`}>
          {content.nav.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`${styles.link} ${isActive ? styles.linkActive : ''}`}
                aria-current={isActive ? 'location' : undefined}
                onClick={() => handleNavClick(item.id)}
              >
                {item.label}
              </a>
            );
          })}
        </div>

        <div className={styles.tools}>
          <div
            className={styles.languageSwitch}
            role="group"
            aria-label={content.languageSwitcherLabel}
          >
            <button
              type="button"
              lang="en"
              className={`${styles.langOption} ${language === 'en' ? styles.langOptionActive : ''}`}
              aria-pressed={language === 'en'}
              onClick={() => onSelectLanguage('en')}
            >
              EN
            </button>
            <span className={styles.langSep} aria-hidden="true" />
            <button
              type="button"
              lang="ar"
              className={`${styles.langOption} ${language === 'ar' ? styles.langOptionActive : ''}`}
              aria-pressed={language === 'ar'}
              onClick={() => onSelectLanguage('ar')}
            >
              عربي
            </button>
          </div>

          <button
            className={styles.themeButton}
            type="button"
            onClick={onToggleTheme}
            aria-pressed={theme === 'dark'}
            aria-label={theme === 'dark' ? content.switchToLightAria : content.switchToDarkAria}
            title={theme === 'dark' ? content.switchToLightAria : content.switchToDarkAria}
          >
            {theme === 'dark' ? (
              <svg
                className={styles.themeSvg}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="4.25" />
                <path d="M12 2.5v2.25M12 19.25v2.25M4.93 4.93l1.6 1.6M17.47 17.47l1.6 1.6M2.5 12h2.25M19.25 12h2.25M4.93 19.07l1.6-1.6M17.47 6.53l1.6-1.6" />
              </svg>
            ) : (
              <svg
                className={styles.themeSvg}
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.6"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M20.2 14.3A8.5 8.5 0 0 1 9.7 3.8a8.5 8.5 0 1 0 10.5 10.5Z" />
              </svg>
            )}
          </button>

          <button
            ref={menuButtonRef}
            className={`${styles.menuButton} ${menuOpen ? styles.menuButtonOpen : ''}`}
            type="button"
            aria-expanded={menuOpen}
            aria-controls="primary-navigation"
            aria-label={menuOpen ? content.menuCloseAria : content.menuOpenAria}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <span />
            <span />
          </button>
        </div>
      </nav>
    </header>
  );
}
