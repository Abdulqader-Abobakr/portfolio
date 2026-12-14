'use client';

import Image from 'next/image';
import { useEffect, useRef, useState } from 'react';
import styles from './WorkSection.module.css';

export default function WorkSection({ content }) {
  const [activeSlideByProject, setActiveSlideByProject] = useState({});
  const [lightbox, setLightbox] = useState(null);
  const closeButtonRef = useRef(null);
  const previousFocusRef = useRef(null);

  const activeProject = lightbox
    ? content.projects.find((item) => item.id === lightbox.projectId) || null
    : null;
  const activeShot =
    activeProject && lightbox ? activeProject.screenshots[lightbox.index] || null : null;
  const isLightboxOpen = Boolean(activeProject && activeShot);

  useEffect(() => {
    if (!isLightboxOpen) return undefined;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    closeButtonRef.current?.focus();

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [isLightboxOpen]);

  useEffect(() => {
    if (!isLightboxOpen || !activeProject) return undefined;

    const total = activeProject.screenshots.length;

    function handleKeyDown(event) {
      if (event.key === 'Escape') {
        setLightbox(null);
        const trigger = previousFocusRef.current;
        previousFocusRef.current = null;
        if (trigger && typeof trigger.focus === 'function') {
          window.requestAnimationFrame(() => trigger.focus());
        }
      } else if (event.key === 'ArrowRight') {
        const isRtl = document.documentElement.dir === 'rtl';
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + (isRtl ? -1 : 1) + total) % total,
              }
            : null
        );
      } else if (event.key === 'ArrowLeft') {
        const isRtl = document.documentElement.dir === 'rtl';
        setLightbox((prev) =>
          prev
            ? {
                ...prev,
                index: (prev.index + (isRtl ? 1 : -1) + total) % total,
              }
            : null
        );
      }
    }

    window.addEventListener('keydown', handleKeyDown);
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isLightboxOpen, activeProject]);

  function closeLightbox() {
    setLightbox(null);
    const trigger = previousFocusRef.current;
    previousFocusRef.current = null;
    if (trigger && typeof trigger.focus === 'function') {
      window.requestAnimationFrame(() => trigger.focus());
    }
  }

  function getSlideIndex(projectId) {
    return activeSlideByProject[projectId] || 0;
  }

  function setSlideIndex(projectId, index) {
    setActiveSlideByProject((prev) => ({ ...prev, [projectId]: index }));
  }

  function openLightbox(projectId, index) {
    previousFocusRef.current = document.activeElement;
    setLightbox({ projectId, index });
  }

  function stepLightbox(delta) {
    if (!activeProject) return;
    const total = activeProject.screenshots.length;
    setLightbox((prev) =>
      prev ? { ...prev, index: (prev.index + delta + total) % total } : null
    );
  }

  return (
    <section id="work" className="ed-section" aria-labelledby="work-heading">
      <div className="ed-container">
        <header className={styles.heading}>
          <div className={styles.headingMain}>
            <p className="ed-eyebrow">{content.eyebrow}</p>
            <h2 id="work-heading" className="ed-h1">{content.title}</h2>
          </div>
          <p className={`ed-body ${styles.intro}`}>{content.intro}</p>
        </header>

        <div className={styles.grid}>
          {content.projects.map((project) => {
            const slideIndex = getSlideIndex(project.id);
            const isMobileTrio = project.layout === 'mobile-trio';

            return (
              <article className={styles.card} key={project.id}>
                <div className={styles.mediaShell}>
                  {isMobileTrio ? (
                    <div className={styles.mobileStage}>
                      {project.screenshots.map((shot, idx) => (
                        <button
                          key={shot.src}
                          type="button"
                          className={styles.mobileShotButton}
                          onClick={() => openLightbox(project.id, idx)}
                          aria-label={`${project.title} — ${content.screenLabel} ${idx + 1}`}
                        >
                          <Image
                            src={shot.src}
                            alt={shot.alt}
                            width={shot.width}
                            height={shot.height}
                            sizes="(max-width: 700px) 30vw, 15vw"
                          />
                        </button>
                      ))}
                    </div>
                  ) : (
                    <button
                      type="button"
                      className={styles.landscapeStage}
                      onClick={() => openLightbox(project.id, slideIndex)}
                      aria-label={`${project.title} — ${content.expandLabel}`}
                    >
                      {project.screenshots.map((shot, idx) => {
                        const isActive = idx === slideIndex;
                        return (
                          <Image
                            key={shot.src}
                            src={shot.src}
                            alt={isActive ? shot.alt : ''}
                            aria-hidden={!isActive}
                            width={shot.width}
                            height={shot.height}
                            loading="lazy"
                            fetchPriority={isActive ? 'auto' : 'low'}
                            sizes="(max-width: 760px) 94vw, 47vw"
                            className={`${styles.landscapeSlide} ${
                              isActive ? styles.landscapeSlideActive : styles.landscapeSlideHidden
                            }`}
                          />
                        );
                      })}
                    </button>
                  )}

                  <div className={styles.mediaBar}>
                    <span className={styles.projectNumber}>{project.number}</span>

                    <div className={styles.mediaControls}>
                      {!isMobileTrio && project.screenshots.length > 1 ? (
                        <div className={styles.slidePicker} role="tablist" aria-label={project.title}>
                          {project.screenshots.map((shot, idx) => {
                            const selected = idx === slideIndex;
                            return (
                              <button
                                key={shot.src}
                                type="button"
                                role="tab"
                                aria-selected={selected}
                                className={`${styles.slideDot} ${selected ? styles.slideDotActive : ''}`}
                                onClick={() => setSlideIndex(project.id, idx)}
                              >
                                {String(idx + 1).padStart(2, '0')}
                              </button>
                            );
                          })}
                        </div>
                      ) : null}

                      <button
                        type="button"
                        className={styles.expandButton}
                        onClick={() => openLightbox(project.id, isMobileTrio ? 0 : slideIndex)}
                      >
                        <span>{content.expandLabel}</span>
                        <span className={styles.arrow} aria-hidden="true">↗</span>
                      </button>
                    </div>
                  </div>
                </div>

                <div className={styles.content}>
                  <h3
                    className={`ed-h3 ${styles.projectTitle}`}
                    lang={/^[A-Za-z0-9\s.-]+$/.test(project.title) ? 'en' : undefined}
                  >
                    {project.title}
                  </h3>

                  <p className={styles.description}>{project.description}</p>

                  <p className={styles.stack}>{project.stack}</p>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {activeProject && activeShot ? (
        <div
          className={styles.lightbox}
          role="dialog"
          aria-modal="true"
          aria-label={activeProject.title}
          onClick={closeLightbox}
        >
          <div className={styles.lightboxInner} onClick={(event) => event.stopPropagation()}>
            <header className={styles.lightboxBar}>
              <div className={styles.lightboxHeading}>
                <span className={styles.lightboxIndex} aria-live="polite">
                  {String(lightbox.index + 1).padStart(2, '0')} / {String(activeProject.screenshots.length).padStart(2, '0')}
                </span>
                <span
                  className={styles.lightboxTitle}
                  lang={/^[A-Za-z0-9\s.-]+$/.test(activeProject.title) ? 'en' : undefined}
                >
                  {activeProject.title}
                </span>
              </div>
              <button
                ref={closeButtonRef}
                type="button"
                className={styles.lightboxClose}
                onClick={closeLightbox}
              >
                {content.closeLabel}
              </button>
            </header>

            <div className={styles.lightboxStage}>
              {activeProject.screenshots.map((shot, idx) => {
                const isActive = idx === lightbox.index;
                return (
                  <Image
                    key={shot.src}
                    src={shot.src}
                    alt={isActive ? shot.alt : ''}
                    aria-hidden={!isActive}
                    width={shot.width}
                    height={shot.height}
                    loading="eager"
                    fetchPriority={isActive ? 'high' : 'low'}
                    sizes="92vw"
                    className={`${styles.lightboxImage} ${
                      isActive ? styles.lightboxImageActive : styles.lightboxImageHidden
                    }`}
                  />
                );
              })}
            </div>

            {activeProject.screenshots.length > 1 ? (
              <footer className={styles.lightboxFooter}>
                <button
                  type="button"
                  className={styles.lightboxStep}
                  onClick={() => stepLightbox(-1)}
                  aria-label={content.prevLabel}
                >
                  <span className={styles.stepArrow} aria-hidden="true">←</span>
                  <span>{content.prevLabel}</span>
                </button>

                <div className={styles.lightboxTabs}>
                  {activeProject.screenshots.map((shot, idx) => (
                    <button
                      key={shot.src}
                      type="button"
                      className={`${styles.lightboxTab} ${idx === lightbox.index ? styles.lightboxTabActive : ''}`}
                      onClick={() => setLightbox({ projectId: activeProject.id, index: idx })}
                    >
                      {String(idx + 1).padStart(2, '0')}
                    </button>
                  ))}
                </div>

                <button
                  type="button"
                  className={styles.lightboxStep}
                  onClick={() => stepLightbox(1)}
                  aria-label={content.nextLabel}
                >
                  <span>{content.nextLabel}</span>
                  <span className={styles.stepArrow} aria-hidden="true">→</span>
                </button>
              </footer>
            ) : null}
          </div>
        </div>
      ) : null}
    </section>
  );
}
