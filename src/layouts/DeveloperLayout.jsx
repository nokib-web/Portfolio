import React, { useEffect, useState } from 'react';
import { useLocation } from 'react-router-dom';
import Header from '../components/Header';

const DeveloperLayout = ({ children }) => {
  const [activeSection, setActiveSection] = useState('hero');
  const location = useLocation();

  useEffect(() => {
    if (location.hash) {
      const id = location.hash.replace('#', '');
      const timer = setTimeout(() => {
        document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
      }, 100);
      return () => clearTimeout(timer);
    }
    window.scrollTo({ top: 0, behavior: 'auto' });
    return undefined;
  }, [location.pathname, location.hash]);

  useEffect(() => {
    const sections = ['hero', 'currently', 'ventures', 'projects', 'what-i-build', 'behind-the-build', 'skills', 'experience', 'archive', 'articles', 'beyond', 'contact'];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActiveSection(entry.target.id);
        });
      },
      { threshold: [0, 0.2], rootMargin: '-35% 0px -55% 0px' }
    );

    sections.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [children]);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200 pt-16 overflow-x-hidden">
      <a
        href="#developer-main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[60] focus:rounded-lg focus:bg-[var(--text)] focus:text-[var(--bg)] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>
      <Header activeSection={activeSection} activePersonaId="developer" />
      <main id="developer-main" className="w-full min-w-0">
        {children}
      </main>
    </div>
  );
};

export default DeveloperLayout;
