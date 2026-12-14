'use client';

import Link from 'next/link';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import styles from './design-system.module.css';

const copy = {
  en: {
    brand: 'Abdulqader',
    sectionTag: 'Design Foundation',
    backHome: 'Home',
    eyebrow: 'Stage 01 · Visual Identity',
    title: 'Minimal Editorial Design Foundation',
    intro:
      'A restrained architectural system of tokens, proportions, and typographic rules built for Abdulqader Al-Shakliah. Every spacing value, color role, hairline border, and responsive scale is centralized in CSS custom properties.',
    meta: 'Light & Dark · Bilingual EN / AR · CSS Custom Properties',
    sections: {
      colors: {
        index: '01',
        title: 'Color System',
        lead: 'Grounded neutral tones with a single warm terracotta accent. Surfaces separate by quiet tonal shifts and 1px hairline borders rather than heavy shadows or glowing gradients.',
      },
      type: {
        index: '02',
        title: 'Typography & Scale',
        lead: 'Newsreader brings classical editorial authority to English headlines, paired with IBM Plex Sans for crisp UI clarity. In Arabic, Noto Naskh Arabic pairs with IBM Plex Sans Arabic for matching serif-to-sans hierarchy.',
      },
      spacing: {
        index: '03',
        title: 'Spacing, Measure & Breakpoints',
        lead: 'A disciplined 4px / 8px architectural progression paired with constrained reading measures and four canonical responsive breakpoints.',
      },
      primitives: {
        index: '04',
        title: 'Borders, Proportions & Primitives',
        lead: 'Foundational interactive elements, hairline index rows, underline form fields, and inverted contrast bands ready to compose future stages.',
      },
    },
    swatches: [
      { name: 'Background', token: '--color-bg', light: '#EBECE7', dark: '#191A18', role: 'Primary page canvas' },
      { name: 'Surface', token: '--color-surface', light: '#F7F7F3', dark: '#242521', role: 'Editorial bands & panels' },
      { name: 'Subtle Surface', token: '--color-surface-subtle', light: '#E2E4DE', dark: '#20211E', role: 'Hover tint & media ground' },
      { name: 'Primary Text', token: '--color-text', light: '#252823', dark: '#F1EFE9', role: 'Headlines & primary copy' },
      { name: 'Secondary Text', token: '--color-text-secondary', light: '#747970', dark: '#A5A39A', role: 'Body copy & metadata' },
      { name: 'Accent', token: '--color-accent', light: '#A66B4F', dark: '#C18A6D', role: 'Primary action & editorial markers' },
    ],
    typeSamples: [
      { label: 'Display', token: '--text-display', className: 'ed-display', text: 'Software built around real work.' },
      { label: 'Heading 1', token: '--text-h1', className: 'ed-h1', text: 'Structured systems, clear craft.' },
      { label: 'Heading 2', token: '--text-h2', className: 'ed-h2', text: 'Selected editorial rhythm' },
      { label: 'Heading 3', token: '--text-h3', className: 'ed-h3', text: 'Web, mobile, and custom engineering' },
      {
        label: 'Statement',
        token: '--text-statement',
        className: 'ed-statement',
        text: 'Good software starts with a clear understanding of the work it is meant to support.',
      },
      {
        label: 'Lead Copy',
        token: '--text-lead',
        className: 'ed-lead',
        text: 'Practical websites, mobile apps, and internal tools designed for clarity and longevity.',
      },
      {
        label: 'Body Copy',
        token: '--text-body',
        className: 'ed-body',
        text: 'Centralized design tokens keep hierarchy, rhythm, and contrast coherent across both light and dark themes.',
      },
    ],
    activePairingLabel: 'Active Pairing',
    activePairingValue: 'Newsreader (Display) + IBM Plex Sans (UI & Body)',
    spacingSubhead: 'Spacing Scale',
    layoutSubhead: 'Layout Widths & Breakpoints',
    actionsSubhead: 'Interactive Controls & Status',
    primaryBtn: 'Start a project',
    secondaryBtn: 'View work',
    inlineLink: 'Read architecture notes',
    statusText: 'Available for local and remote projects',
    rowsSubhead: 'Editorial Hairline Index Rows',
    sampleRows: [
      ['01', 'Editorial Restraint', 'Typography and proportion lead the composition instead of decorative chrome.'],
      ['02', 'Centralized Tokens', 'Colors, spacing, radii, and fluid scales live in one maintainable layer.'],
      ['03', 'Bilingual Parity', 'Optical type scales and logical properties adapt naturally between English and Arabic.'],
    ],
    formSubhead: 'Form Field Primitive',
    fieldName: 'Project Name',
    fieldPlaceholder: 'Internal operations portal',
    fieldNotes: 'Brief Summary',
    fieldNotesPlaceholder: 'Outline goals, scope, and timeline...',
    invertedEyebrow: 'Inverted Editorial Band',
    invertedTitle: 'High-contrast closing sections without visual noise.',
    invertedAction: 'Discuss a project',
    footerNote: 'Stage 01 · Design Foundation Specimen',
  },
  ar: {
    brand: 'عبدالقادر',
    sectionTag: 'الأساس التصميمي',
    backHome: 'الرئيسية',
    eyebrow: 'المرحلة 01 · الهوية البصرية',
    title: 'الأساس البصري — تصميم تحريري بسيط',
    intro:
      'نظام تصميم معماري متوازن من المتغيرات والنسب والقواعد الطباعية لموقع عبدالقادر الشكلية. كل لون ومسافة وحدّ رفيع وحجم خط مُدار مركزيًا عبر متغيرات CSS.',
    meta: 'نهاري وليلي · ثنائي اللغة عربي / إنجليزي · متغيرات CSS مركزية',
    sections: {
      colors: {
        index: '01',
        title: 'نظام الألوان',
        lead: 'درجات محايدة دافئة مع لون تمييز واحد متزن. تتحدد الأسطح عبر فروق لونية هادئة وخطوط رفيعة بسمك 1px بدل الظلال الثقيلة أو التدرجات المبالغ فيها.',
      },
      type: {
        index: '02',
        title: 'الخطوط وتدرّج الأحجام',
        lead: 'يجمع التصميم العربي بين خط Noto Naskh Arabic للعناوين التحريرية وخط IBM Plex Sans Arabic للنصوص والواجهة، بمقابل متوازن لثنائية Newsreader و IBM Plex Sans في الإنجليزية.',
      },
      spacing: {
        index: '03',
        title: 'المسافات والعرض ونقاط الاستجابة',
        lead: 'تدرّج مساحات منضبط بمضاعفات 4px و 8px مع عرض قراءة مدروس وأربع نقاط استجابة قياسية.',
      },
      primitives: {
        index: '04',
        title: 'الحدود والنسب والعناصر الأساسية',
        lead: 'الأزرار والروابط وصفوف الفهرس وحقول الإدخال والشرائط المتباينة الجاهزة لبناء المراحل القادمة.',
      },
    },
    swatches: [
      { name: 'الخلفية', token: '--color-bg', light: '#EBECE7', dark: '#191A18', role: 'خلفية الصفحة الأساسية' },
      { name: 'السطح', token: '--color-surface', light: '#F7F7F3', dark: '#242521', role: 'الشرائط واللوحات التحريرية' },
      { name: 'سطح خفيف', token: '--color-surface-subtle', light: '#E2E4DE', dark: '#20211E', role: 'تمييز التمرير وحاويات الوسائط' },
      { name: 'النص الأساسي', token: '--color-text', light: '#252823', dark: '#F1EFE9', role: 'العناوين والنص الرئيسي' },
      { name: 'النص الثانوي', token: '--color-text-secondary', light: '#747970', dark: '#A5A39A', role: 'الفقرات والبيانات الوصفية' },
      { name: 'لون التمييز', token: '--color-accent', light: '#A66B4F', dark: '#C18A6D', role: 'الإجراء الأساسي وعلامات الإبراز' },
    ],
    typeSamples: [
      { label: 'عرض رئيسي', token: '--text-display', className: 'ed-display', text: 'برمجيات مبنية حول العمل الحقيقي.' },
      { label: 'عنوان 1', token: '--text-h1', className: 'ed-h1', text: 'أنظمة واضحة وتنفيذ متقن.' },
      { label: 'عنوان 2', token: '--text-h2', className: 'ed-h2', text: 'إيقاع تحريري متوازن' },
      { label: 'عنوان 3', token: '--text-h3', className: 'ed-h3', text: 'تطوير الويب والجوال والحلول المخصصة' },
      {
        label: 'بيان تحريري',
        token: '--text-statement',
        className: 'ed-statement',
        text: 'تبدأ البرمجيات الجيدة بفهم واضح للعمل الذي صُممت لخدمته وبنية قابلة للصيانة.',
      },
      {
        label: 'مقدمة',
        token: '--text-lead',
        className: 'ed-lead',
        text: 'مواقع وتطبيقات وأدوات أعمال مصممة للاستخدام الواضح والأداء الموثوق.',
      },
      {
        label: 'نص أساسي',
        token: '--text-body',
        className: 'ed-body',
        text: 'توفر المتغيرات المركزية تناسقًا بصريًا دقيقًا في الأحجام والتباين بين الوضعين النهاري والليلي.',
      },
    ],
    activePairingLabel: 'الخطوط النشطة',
    activePairingValue: 'Noto Naskh Arabic (العناوين) + IBM Plex Sans Arabic (النص والواجهة)',
    spacingSubhead: 'مقياس المسافات',
    layoutSubhead: 'أبعاد التخطيط ونقاط الاستجابة',
    actionsSubhead: 'الأزرار والروابط والحالة',
    primaryBtn: 'ابدأ مشروعك',
    secondaryBtn: 'عرض الأعمال',
    inlineLink: 'قراءة ملاحظات البنية',
    statusText: 'متاح للمشاريع المحلية وعن بُعد',
    rowsSubhead: 'صفوف الفهرس التحريرية',
    sampleRows: [
      ['01', 'بساطة تحريرية', 'الطباعة والتناسب يقودان التكوين بدل الزخارف والعناصر الزائدة.'],
      ['02', 'متغيرات مركزية', 'الألوان والمسافات والحدود والأحجام المرنة مُدارة في طبقة واحدة واضحة.'],
      ['03', 'توازن ثنائي اللغة', 'مقاييس بصرية وخصائص منطقية تتكيف بسلاسة بين العربية والإنجليزية.'],
    ],
    formSubhead: 'عناصر الإدخال الأساسية',
    fieldName: 'اسم المشروع',
    fieldPlaceholder: 'بوابة إدارة العمليات الداخلية',
    fieldNotes: 'موجز مختصر',
    fieldNotesPlaceholder: 'اذكر الهدف والنطاق والجدول الزمني...',
    invertedEyebrow: 'شريط تباين معكوس',
    invertedTitle: 'أقسام ختامية عالية التباين دون ضجيج بصري.',
    invertedAction: 'ناقش مشروعك',
    footerNote: 'المرحلة 01 · نموذج الأساس التصميمي',
  },
};

const spacingTokens = [
  ['--space-2', '8px'],
  ['--space-4', '16px'],
  ['--space-6', '24px'],
  ['--space-8', '32px'],
  ['--space-12', '48px'],
  ['--space-16', '64px'],
  ['--space-24', '96px'],
  ['--space-28', '112px'],
];

const layoutMetrics = [
  ['--container-max', '1180px'],
  ['--container-narrow', '832px'],
  ['--measure-display', '720px'],
  ['--measure-copy', '560px'],
  ['--header-height', '76px / 66px'],
  ['--bp-sm / md / lg / xl', '480 / 700 / 980 / 1180px'],
];

export default function DesignPreview() {
  const { language, toggleLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();

  const t = copy[language];

  return (
    <div className={styles.page}>
      <header className={styles.header}>
        <div className={`ed-container ${styles.headerInner}`}>
          <div className={styles.brandGroup}>
            <Link className={styles.wordmark} href="/">
              <span className={styles.monogram}>{language === 'ar' ? 'ع' : 'A'}</span>
              <b className={styles.brandName}>{t.brand}</b>
            </Link>
            <span className={styles.divider} aria-hidden="true" />
            <span className={styles.sectionTag}>{t.sectionTag}</span>
          </div>

          <div className={styles.controls}>
            <Link className={styles.backLink} href="/">
              {t.backHome}
            </Link>
            <button
              className={styles.pillButton}
              type="button"
              lang={language === 'en' ? 'ar' : 'en'}
              onClick={toggleLanguage}
              aria-label={language === 'en' ? 'Switch to Arabic' : 'Switch to English'}
            >
              {language === 'en' ? 'عربي' : 'EN'}
            </button>
            <button
              className={styles.themeButton}
              type="button"
              onClick={toggleTheme}
              aria-pressed={theme === 'dark'}
              aria-label={
                theme === 'dark'
                  ? language === 'en'
                    ? 'Switch to light theme'
                    : 'التبديل إلى الوضع الفاتح'
                  : language === 'en'
                    ? 'Switch to dark theme'
                    : 'التبديل إلى الوضع الداكن'
              }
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
          </div>
        </div>
      </header>

      <main>
        <section className={`ed-section--compact ${styles.masthead}`}>
          <div className="ed-container">
            <p className="ed-eyebrow">{t.eyebrow}</p>
            <h1 className={`ed-display ${styles.mastheadTitle}`}>{t.title}</h1>
            <p className={`ed-lead ${styles.mastheadIntro}`}>{t.intro}</p>
            <p className={`ed-meta ${styles.mastheadMeta}`}>{t.meta}</p>
          </div>
        </section>

        <section className="ed-section ed-section--ruled">
          <div className="ed-container">
            <header className={styles.sectionHead}>
              <div className={styles.sectionTitleGroup}>
                <span className={styles.sectionIndex}>{t.sections.colors.index}</span>
                <h2 className="ed-h2">{t.sections.colors.title}</h2>
              </div>
              <p className="ed-body">{t.sections.colors.lead}</p>
            </header>

            <div className={styles.swatchGrid}>
              {t.swatches.map((swatch) => (
                <article className={styles.swatchCard} key={swatch.token}>
                  <div
                    className={styles.swatchChip}
                    style={{ backgroundColor: `var(${swatch.token})` }}
                  />
                  <div className={styles.swatchBody}>
                    <div className={styles.swatchTop}>
                      <h3 className={styles.swatchName}>{swatch.name}</h3>
                      <span className="ed-mono">
                        {theme === 'light' ? swatch.light : swatch.dark}
                      </span>
                    </div>
                    <p className={`ed-mono ${styles.swatchToken}`}>{swatch.token}</p>
                    <p className="ed-meta">{swatch.role}</p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="ed-section ed-band-surface">
          <div className="ed-container">
            <header className={styles.sectionHead}>
              <div className={styles.sectionTitleGroup}>
                <span className={styles.sectionIndex}>{t.sections.type.index}</span>
                <h2 className="ed-h2">{t.sections.type.title}</h2>
              </div>
              <p className="ed-body">{t.sections.type.lead}</p>
            </header>

            <div className={styles.pairingBanner}>
              <span className="ed-eyebrow">{t.activePairingLabel}</span>
              <span className={styles.pairingValue}>{t.activePairingValue}</span>
            </div>

            <div className={styles.specimenList}>
              {t.typeSamples.map((sample) => (
                <div className={styles.specimenRow} key={sample.token}>
                  <div className={styles.specimenMeta}>
                    <span className={styles.specimenLabel}>{sample.label}</span>
                    <span className="ed-mono">{sample.token}</span>
                  </div>
                  <p className={sample.className}>{sample.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="ed-section ed-section--ruled">
          <div className="ed-container">
            <header className={styles.sectionHead}>
              <div className={styles.sectionTitleGroup}>
                <span className={styles.sectionIndex}>{t.sections.spacing.index}</span>
                <h2 className="ed-h2">{t.sections.spacing.title}</h2>
              </div>
              <p className="ed-body">{t.sections.spacing.lead}</p>
            </header>

            <div className={styles.twoCol}>
              <div>
                <h3 className={`ed-eyebrow ${styles.subhead}`}>{t.spacingSubhead}</h3>
                <div className={styles.spacingList}>
                  {spacingTokens.map(([token, px]) => (
                    <div className={styles.spacingRow} key={token}>
                      <span className="ed-mono">{token}</span>
                      <div className={styles.spacingTrack}>
                        <span className={styles.spacingBar} style={{ width: `var(${token})` }} />
                      </div>
                      <span className={`ed-mono ${styles.spacingPx}`}>{px}</span>
                    </div>
                  ))}
                </div>
              </div>

              <div>
                <h3 className={`ed-eyebrow ${styles.subhead}`}>{t.layoutSubhead}</h3>
                <dl className={styles.metricsList}>
                  {layoutMetrics.map(([token, value]) => (
                    <div className={styles.metricRow} key={token}>
                      <dt className="ed-mono">{token}</dt>
                      <dd className="ed-mono">{value}</dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </div>
        </section>

        <section className="ed-section">
          <div className="ed-container">
            <header className={styles.sectionHead}>
              <div className={styles.sectionTitleGroup}>
                <span className={styles.sectionIndex}>{t.sections.primitives.index}</span>
                <h2 className="ed-h2">{t.sections.primitives.title}</h2>
              </div>
              <p className="ed-body">{t.sections.primitives.lead}</p>
            </header>

            <div className={styles.primitivesGrid}>
              <div className={styles.primitiveBlock}>
                <h3 className={`ed-eyebrow ${styles.subhead}`}>{t.actionsSubhead}</h3>
                <div className={styles.actionRow}>
                  <button className="ed-btn ed-btn--primary" type="button">
                    <span>{t.primaryBtn}</span>
                    <span className={styles.arrow} aria-hidden="true">↗</span>
                  </button>
                  <button className="ed-btn ed-btn--outline" type="button">
                    {t.secondaryBtn}
                  </button>
                  <a className="ed-link" href="#primitives-demo">
                    <span>{t.inlineLink}</span>
                    <span className={styles.arrow} aria-hidden="true">↗</span>
                  </a>
                </div>
                <p className={`ed-status ${styles.statusSpacing}`}>{t.statusText}</p>
              </div>

              <div className={styles.formPanel} id="primitives-demo">
                <h3 className={`ed-eyebrow ${styles.subhead}`}>{t.formSubhead}</h3>
                <div className={styles.formStack}>
                  <label className="ed-field">
                    <span className="ed-field-label">{t.fieldName}</span>
                    <input className="ed-input" type="text" placeholder={t.fieldPlaceholder} />
                  </label>
                  <label className="ed-field">
                    <span className="ed-field-label">{t.fieldNotes}</span>
                    <input className="ed-input" type="text" placeholder={t.fieldNotesPlaceholder} />
                  </label>
                </div>
              </div>
            </div>

            <div className={styles.rowsBlock}>
              <h3 className={`ed-eyebrow ${styles.subhead}`}>{t.rowsSubhead}</h3>
              <div className={styles.indexList}>
                {t.sampleRows.map(([num, title, detail]) => (
                  <article className={styles.indexRow} key={num}>
                    <span className={styles.rowNum}>{num}</span>
                    <h4 className="ed-h3">{title}</h4>
                    <p className="ed-body">{detail}</p>
                  </article>
                ))}
              </div>
            </div>
          </div>
        </section>

        <section className={`ed-section--compact ed-band-inverted ${styles.invertedBand}`}>
          <div className={`ed-container ${styles.invertedInner}`}>
            <div>
              <p className={`ed-eyebrow ${styles.invertedEyebrow}`}>{t.invertedEyebrow}</p>
              <h2 className={`ed-h2 ${styles.invertedTitle}`}>{t.invertedTitle}</h2>
            </div>
            <Link className={`ed-link ${styles.invertedLink}`} href="/">
              <span>{t.invertedAction}</span>
              <span className={styles.arrow} aria-hidden="true">↗</span>
            </Link>
          </div>
        </section>
      </main>

      <footer className={styles.footer}>
        <div className={`ed-container ${styles.footerInner}`}>
          <span className="ed-meta">{t.footerNote}</span>
          <span className="ed-meta">{language === 'ar' ? 'عبدالقادر الشكلية' : 'Abdulqader Al-Shakliah'}</span>
        </div>
      </footer>
    </div>
  );
}
