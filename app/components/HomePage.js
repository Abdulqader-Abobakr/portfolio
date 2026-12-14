'use client';

import { useEffect, useState } from 'react';
import { useLanguage } from '../context/LanguageContext';
import { useTheme } from '../context/ThemeContext';
import { NAV_IDS } from '../data/siteContent';
import AboutSection from './AboutSection';
import ContactSection from './ContactSection';
import ExperienceSection from './ExperienceSection';
import Footer from './Footer';
import HeroSection from './HeroSection';
import Navbar from './Navbar';
import ProcessSection from './ProcessSection';
import ServicesSection from './ServicesSection';
import StackSection from './StackSection';
import WorkSection from './WorkSection';

export default function HomePage() {
  const { language, t: content, setLanguage } = useLanguage();
  const { theme, toggleTheme } = useTheme();
  const [activeSection, setActiveSection] = useState('home');
  const [selectedServiceTypeId, setSelectedServiceTypeId] = useState('');

  useEffect(() => {
    const sections = NAV_IDS.map((id) => document.getElementById(id)).filter(Boolean);
    if (!sections.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);
        if (visible.length > 0) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: '-25% 0px -55% 0px',
        threshold: [0.1, 0.35, 0.6],
      }
    );

    sections.forEach((section) => observer.observe(section));

    function handleEdgeScroll() {
      if (window.scrollY < 120) {
        setActiveSection('home');
      } else if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 48) {
        setActiveSection('contact');
      }
    }

    window.addEventListener('scroll', handleEdgeScroll, { passive: true });
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', handleEdgeScroll);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#main-content">
        {content.skipToContent}
      </a>

      <Navbar
        content={content}
        language={language}
        theme={theme}
        activeSection={activeSection}
        onSelectSection={setActiveSection}
        onSelectLanguage={setLanguage}
        onToggleTheme={toggleTheme}
      />

      <main id="main-content">
        <HeroSection
          content={content.hero}
          language={language}
          whatsappPrefill={content.contact.whatsappPrefill}
        />

        <ServicesSection
          content={content.services}
          onSelectServiceType={setSelectedServiceTypeId}
        />

        <WorkSection content={content.work} />

        <StackSection content={content.stack} />

        <ExperienceSection content={content.experience} />

        <AboutSection content={content.about} />

        <ProcessSection content={content.process} />

        <ContactSection
          content={content.contact}
          selectedTypeId={selectedServiceTypeId}
          onSelectedTypeChange={setSelectedServiceTypeId}
        />
      </main>

      <Footer
        content={content.footer}
        navItems={content.nav}
        fullName={content.fullName}
        monogram={content.monogram}
        whatsappPrefill={content.contact.whatsappPrefill}
      />
    </>
  );
}
