'use client';

import { useState } from 'react';
import {
  CONTACT_EMAIL,
  WHATSAPP_NUMBER_DISPLAY,
  buildWhatsappUrl,
} from '../data/siteContent';
import styles from './ContactSection.module.css';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export default function ContactSection({
  content,
  selectedTypeId,
  onSelectedTypeChange,
}) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState({});
  const [preparedMailto, setPreparedMailto] = useState('');

  const validTypeId = content.types.some((item) => item.id === selectedTypeId)
    ? selectedTypeId
    : '';

  function clearFieldError(field) {
    setErrors((prev) => {
      if (!prev[field]) return prev;
      const next = { ...prev };
      delete next[field];
      return next;
    });
  }

  function handleSubmit(event) {
    event.preventDefault();

    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();
    const nextErrors = {};

    if (!trimmedName) {
      nextErrors.name = 'nameRequired';
    }
    if (!trimmedEmail) {
      nextErrors.email = 'emailRequired';
    } else if (!EMAIL_PATTERN.test(trimmedEmail)) {
      nextErrors.email = 'emailInvalid';
    }
    if (!validTypeId) {
      nextErrors.type = 'typeRequired';
    }
    if (!trimmedMessage) {
      nextErrors.message = 'messageRequired';
    }

    if (Object.keys(nextErrors).length > 0) {
      setErrors(nextErrors);
      const firstField = Object.keys(nextErrors)[0];
      const target = event.currentTarget.elements.namedItem(firstField);
      if (target && typeof target.focus === 'function') {
        target.focus();
      }
      return;
    }

    setErrors({});

    const typeEntry = content.types.find((item) => item.id === validTypeId);
    const typeLabel = typeEntry ? typeEntry.label : validTypeId;
    const tpl = content.emailTemplate;

    const subject = encodeURIComponent(`${tpl.subjectPrefix} (${typeLabel}) — ${trimmedName}`);
    const body = encodeURIComponent(
      `${tpl.nameHeading}: ${trimmedName}\n${tpl.emailHeading}: ${trimmedEmail}\n${tpl.typeHeading}: ${typeLabel}\n\n${tpl.descriptionHeading}:\n${trimmedMessage}`
    );
    const mailtoUrl = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

    setPreparedMailto(mailtoUrl);
    window.location.href = mailtoUrl;
  }

  return (
    <section id="contact" className={`ed-section ed-band-inverted ${styles.section}`} aria-labelledby="contact-heading">
      <div className={`ed-container ${styles.grid}`}>
        <header className={styles.copy}>
          <p className={`ed-eyebrow ${styles.eyebrow}`}>{content.eyebrow}</p>
          <h2 id="contact-heading" className={`ed-display ${styles.title}`}>{content.title}</h2>
          <p className={styles.intro}>{content.intro}</p>

          <div className={styles.directBlock}>
            <p className={styles.directHeading}>{content.directLabel}</p>
            <div className={styles.channels}>
              <div className={styles.channel}>
                <span className={styles.channelLabel}>{content.emailLabel}</span>
                <a className={`ed-link ${styles.channelLink}`} href={`mailto:${CONTACT_EMAIL}`}>
                  <span className={styles.ltrValue}>{CONTACT_EMAIL}</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </a>
              </div>

              <div className={styles.channel}>
                <span className={styles.channelLabel}>{content.whatsappLabel}</span>
                <a
                  className={`ed-link ${styles.channelLink}`}
                  href={buildWhatsappUrl(content.whatsappPrefill)}
                  target="_blank"
                  rel="noreferrer"
                >
                  <span>{content.whatsappCta}</span>
                  <span className={styles.ltrValue}>({WHATSAPP_NUMBER_DISPLAY})</span>
                  <span className={styles.arrow} aria-hidden="true">↗</span>
                </a>
              </div>
            </div>
          </div>
        </header>

        <form className={styles.form} onSubmit={handleSubmit} noValidate>
          <h3 className={`ed-h3 ${styles.formTitle}`}>{content.formTitle}</h3>

          <div className={styles.fields}>
            <div className="ed-field">
              <label className="ed-field-label" htmlFor="contact-name">
                {content.nameLabel}
              </label>
              <input
                id="contact-name"
                className={`ed-input ${errors.name ? styles.inputError : ''}`}
                name="name"
                type="text"
                autoComplete="name"
                placeholder={content.namePlaceholder}
                value={name}
                onChange={(event) => {
                  setName(event.target.value);
                  clearFieldError('name');
                }}
                aria-invalid={Boolean(errors.name)}
                aria-describedby={errors.name ? 'contact-name-error' : undefined}
                required
              />
              {errors.name ? (
                <p id="contact-name-error" className={styles.errorMessage} role="alert">
                  {content.validation[errors.name]}
                </p>
              ) : null}
            </div>

            <div className="ed-field">
              <label className="ed-field-label" htmlFor="contact-email">
                {content.emailFieldLabel}
              </label>
              <input
                id="contact-email"
                className={`ed-input ${styles.emailInput} ${errors.email ? styles.inputError : ''}`}
                name="email"
                type="email"
                dir="ltr"
                autoComplete="email"
                placeholder={content.emailPlaceholder}
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  clearFieldError('email');
                }}
                aria-invalid={Boolean(errors.email)}
                aria-describedby={errors.email ? 'contact-email-error' : undefined}
                required
              />
              {errors.email ? (
                <p id="contact-email-error" className={styles.errorMessage} role="alert">
                  {content.validation[errors.email]}
                </p>
              ) : null}
            </div>

            <div className="ed-field">
              <label className="ed-field-label" htmlFor="contact-type">
                {content.typeLabel}
              </label>
              <select
                id="contact-type"
                className={`ed-input ${styles.select} ${errors.type ? styles.inputError : ''}`}
                name="type"
                value={validTypeId}
                onChange={(event) => {
                  onSelectedTypeChange(event.target.value);
                  clearFieldError('type');
                }}
                aria-invalid={Boolean(errors.type)}
                aria-describedby={errors.type ? 'contact-type-error' : undefined}
                required
              >
                <option value="" disabled>
                  {content.typePlaceholder}
                </option>
                {content.types.map((item) => (
                  <option key={item.id} value={item.id}>
                    {item.label}
                  </option>
                ))}
              </select>
              {errors.type ? (
                <p id="contact-type-error" className={styles.errorMessage} role="alert">
                  {content.validation[errors.type]}
                </p>
              ) : null}
            </div>

            <div className="ed-field">
              <label className="ed-field-label" htmlFor="contact-message">
                {content.descriptionLabel}
              </label>
              <textarea
                id="contact-message"
                className={`ed-input ${styles.textarea} ${errors.message ? styles.inputError : ''}`}
                name="message"
                rows={4}
                placeholder={content.descriptionPlaceholder}
                value={message}
                onChange={(event) => {
                  setMessage(event.target.value);
                  clearFieldError('message');
                }}
                aria-invalid={Boolean(errors.message)}
                aria-describedby={errors.message ? 'contact-message-error' : undefined}
                required
              />
              {errors.message ? (
                <p id="contact-message-error" className={styles.errorMessage} role="alert">
                  {content.validation[errors.message]}
                </p>
              ) : null}
            </div>
          </div>

          <button className={`ed-btn ed-btn--primary ${styles.submit}`} type="submit">
            <span>{content.submitLabel}</span>
            <span className={styles.arrow} aria-hidden="true">↗</span>
          </button>

          <p className={styles.disclosure}>{content.disclosure}</p>

          {preparedMailto ? (
            <div className={styles.preparedBox} role="status" aria-live="polite">
              <p className={styles.preparedText}>{content.preparedNote}</p>
              <a className={`ed-link ${styles.preparedLink}`} href={preparedMailto}>
                <span>{content.openDraftLink}</span>
                <span className={styles.arrow} aria-hidden="true">↗</span>
              </a>
            </div>
          ) : null}
        </form>
      </div>
    </section>
  );
}
