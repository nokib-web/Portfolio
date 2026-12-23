import React, { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  ChevronDown,
  Code2,
  Feather,
  Compass,
  Coffee,
  Menu,
  Moon,
  Sun,
} from 'lucide-react';
import MobileMenu from './MobileMenu';
import { safeGetStorage, safeSetStorage } from '../config';
import { IDENTITY, PERSONA_CARDS } from '../data/siteContent';

const PersonaIcon = ({ id }) => {
  if (id === 'writer') return <Feather className="w-4 h-4" strokeWidth={1.75} />;
  if (id === 'friend') return <Coffee className="w-4 h-4" strokeWidth={1.75} />;
  if (id === 'philosopher') return <Compass className="w-4 h-4" strokeWidth={1.75} />;
  return <Code2 className="w-4 h-4" strokeWidth={1.75} />;
};

const Header = ({ activeSection, activePersonaId = 'developer' }) => {
  const location = useLocation();
  const isBlogPage = location.pathname.startsWith('/developer/blog');

  const [isDarkMode, setIsDarkMode] = useState(() => safeGetStorage('theme', 'light') === 'dark');
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (isDarkMode) {
      document.documentElement.classList.add('dark');
      safeSetStorage('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      safeSetStorage('theme', 'light');
    }
  }, [isDarkMode]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    if (!isDropdownOpen) return undefined;
    const onDocClick = (e) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target)) setIsDropdownOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setIsDropdownOpen(false);
    };
    document.addEventListener('mousedown', onDocClick);
    window.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('mousedown', onDocClick);
      window.removeEventListener('keydown', onKey);
    };
  }, [isDropdownOpen]);

  const isPhilosopher = activePersonaId === 'philosopher';
  const isFriend = activePersonaId === 'friend';
  const isWriter = activePersonaId === 'writer';

  const brandLabel = isWriter ? 'Writer' : isFriend ? 'Friend' : isPhilosopher ? 'Deep Thinker' : 'Developer';
  const personaHome = isWriter ? '/writer' : isFriend ? '/friend' : isPhilosopher ? '/philosopher' : '/developer';

  // Nearly opaque sticky backgrounds so bright project screenshots never bleed behind nav text
  const bgStyle = isPhilosopher
    ? { backgroundColor: scrolled ? 'rgba(15, 17, 23, 0.97)' : '#0F1117' }
    : isFriend
      ? { backgroundColor: isDarkMode ? (scrolled ? 'rgba(20, 19, 18, 0.97)' : '#141312') : (scrolled ? 'rgba(250, 247, 242, 0.97)' : '#FAF7F2') }
      : isWriter
        ? { backgroundColor: isDarkMode ? (scrolled ? 'rgba(20, 21, 19, 0.97)' : '#141513') : (scrolled ? 'rgba(250, 249, 245, 0.97)' : '#FAF9F5') }
        : { backgroundColor: isDarkMode ? (scrolled ? 'rgba(13, 14, 16, 0.97)' : '#0D0E10') : (scrolled ? 'rgba(250, 250, 249, 0.97)' : '#FAFAF9') };

  const textBorderCls = isPhilosopher
    ? `text-[#F5F5F7] ${scrolled ? 'border-b border-white/12 shadow-[0_8px_24px_-12px_rgba(0,0,0,0.65)]' : 'border-b border-transparent'}`
    : isFriend
      ? `text-[#1C1917] dark:text-[#F5F2EC] ${scrolled ? 'border-b border-[#E5DDD0] dark:border-white/12 elev-1' : 'border-b border-transparent'}`
      : isWriter
        ? `text-[#151518] dark:text-[#F5F5F3] ${scrolled ? 'border-b border-[#E5E3DC] dark:border-white/12 elev-1' : 'border-b border-transparent'}`
        : `text-[var(--text)] ${scrolled ? 'border-b border-[var(--border)] elev-1' : 'border-b border-transparent'}`;

  const navLinks = isWriter
    ? [
        { label: 'Essays', href: '/writer#essays' },
        { label: 'Desk', href: '/writer#scraps' },
        { label: 'About', href: '/writer#about' },
        { label: 'Contact', href: '/writer#contact' },
      ]
    : isFriend
      ? [
          { label: 'Stories', href: '/friend#chapters' },
          { label: 'Rituals', href: '/friend#vibe-check' },
          { label: 'Photos', href: '/friend#gallery' },
          { label: 'Say Hi', href: '/friend#contact-box' },
        ]
      : isPhilosopher
        ? [
            { label: 'Overview', href: '/philosopher#overview' },
            { label: 'Inquiry', href: '/philosopher#realms' },
            { label: 'Epilogue', href: '/philosopher#epilogue' },
          ]
        : [
            { label: 'Home', href: '/developer#hero', id: 'hero' },
            { label: 'Ventures', href: '/developer#ventures', id: 'ventures' },
            { label: 'Work', href: '/developer#projects', id: 'projects' },
            { label: 'Expertise', href: '/developer#skills', id: 'skills' },
            { label: 'About', href: '/developer#experience', id: 'experience' },
            { label: 'Contact', href: '/developer#contact', id: 'contact' },
          ];

  return (
    <header
      style={bgStyle}
      className={`fixed top-0 left-0 right-0 z-[70] transition-all duration-250 backdrop-blur-md ${
        scrolled ? 'h-[58px]' : 'h-16'
      } ${textBorderCls}`}
    >
      <div className="site-container h-full flex items-center justify-between gap-4">
        {/* Left: Home & Wordmark */}
        <div className="flex items-center gap-3 min-w-0">
          <Link
            to="/"
            className="inline-flex items-center gap-1.5 text-[13px] font-medium opacity-70 hover:opacity-100 transition-opacity shrink-0"
            title="Main homepage"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            <span className="hidden sm:inline">Home</span>
          </Link>
          <span className="h-4 w-px bg-current opacity-15" aria-hidden="true" />
          <Link
            to={personaHome}
            className="font-heading text-[16px] font-semibold tracking-[-0.02em] truncate"
          >
            {IDENTITY.shortName}
            <span className="text-[var(--accent)]">.</span>
            <span className="font-normal opacity-55 ml-1.5">/ {brandLabel}</span>
          </Link>
        </div>

        {/* Center Nav */}
        <nav aria-label="Persona navigation" className="hidden lg:flex items-center gap-6 text-[13.5px] font-medium">
          {navLinks.map((item) => {
            const isActive = item.id === 'blog' ? isBlogPage : activeSection === item.id;
            const cls = `relative py-1 transition-colors ${isActive ? 'opacity-100 font-semibold' : 'opacity-70 hover:opacity-100'}`;
            const bar = (
              <span
                className={`absolute left-0 right-0 -bottom-0.5 h-[2px] rounded-full bg-[var(--accent)] transition-transform duration-200 origin-left ${
                  isActive ? 'scale-x-100' : 'scale-x-0'
                }`}
                aria-hidden="true"
              />
            );
            return item.to ? (
              <Link key={item.label} to={item.to} className={cls}>
                {item.label}
                {bar}
              </Link>
            ) : (
              <a key={item.label} href={item.href} className={cls}>
                {item.label}
                {bar}
              </a>
            );
          })}
        </nav>

        {/* Right: Blog link (compact) + Personas Dropdown + Theme Toggle */}
        <div className="flex items-center gap-2 shrink-0">
          {!isPhilosopher && !isWriter && !isFriend && (
            <Link
              to="/developer/blog"
              className={`hidden sm:inline-flex items-center min-h-[34px] px-2.5 text-[13px] font-medium transition-opacity ${
                isBlogPage ? 'text-[var(--accent)] font-semibold' : 'opacity-75 hover:opacity-100'
              }`}
            >
              Blog
            </Link>
          )}

          <div className="relative hidden sm:block" ref={dropdownRef}>
            <button
              type="button"
              onClick={() => setIsDropdownOpen((v) => !v)}
              aria-expanded={isDropdownOpen}
              aria-haspopup="menu"
              className={`inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border text-[13px] font-medium transition-colors ${
                isPhilosopher
                  ? 'border-white/15 bg-white/5 hover:border-white/30 text-white'
                  : 'border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-secondary)]/50'
              }`}
            >
              <span>Personas</span>
              <ChevronDown className={`w-3.5 h-3.5 transition-transform ${isDropdownOpen ? 'rotate-180' : ''}`} />
            </button>

            {isDropdownOpen && (
              <div
                role="menu"
                className={`absolute right-0 mt-2 w-72 rounded-2xl border p-2 elev-4 z-50 ${
                  isPhilosopher
                    ? 'bg-[#161922] border-white/12 text-[#F5F5F5]'
                    : 'bg-[var(--surface)] border-[var(--border)] text-[var(--text)]'
                }`}
              >
                {PERSONA_CARDS.map((card) => {
                  const isCurrent = activePersonaId === card.id;
                  return (
                    <Link
                      key={card.id}
                      to={card.route}
                      role="menuitem"
                      onClick={() => setIsDropdownOpen(false)}
                      className={`flex items-start gap-3 rounded-xl px-3 py-2.5 transition-colors ${
                        isCurrent
                          ? isPhilosopher ? 'bg-white/10' : 'bg-[var(--accent-soft)]'
                          : isPhilosopher ? 'hover:bg-white/5' : 'hover:bg-[var(--bg)]'
                      }`}
                    >
                      <span
                        className="mt-0.5 inline-flex items-center justify-center w-8 h-8 rounded-lg shrink-0"
                        style={{
                          backgroundColor: isPhilosopher ? 'rgba(255,255,255,0.08)' : card.accentSoft,
                          color: isPhilosopher ? '#C7D2FE' : card.accent,
                        }}
                      >
                        <PersonaIcon id={card.id} />
                      </span>
                      <div className="min-w-0">
                        <p className="font-heading text-[13.5px] font-semibold flex items-center gap-1.5">
                          <span>{card.displayTitle}</span>
                          {isCurrent && <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" />}
                        </p>
                        <p className={`text-[12px] leading-snug mt-0.5 ${isPhilosopher ? 'text-slate-300' : 'text-[var(--text-secondary)]'}`}>
                          {card.subtitle}
                        </p>
                      </div>
                    </Link>
                  );
                })}
              </div>
            )}
          </div>

          {!isPhilosopher && (
            <button
              type="button"
              onClick={() => setIsDarkMode((prev) => !prev)}
              aria-label={isDarkMode ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-[36px] h-[36px] rounded-lg border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-secondary)]/50 transition-colors"
            >
              {isDarkMode ? <Sun className="w-4 h-4" /> : <Moon className="w-4 h-4" />}
            </button>
          )}

          <button
            type="button"
            onClick={() => setIsMenuOpen(true)}
            aria-label="Open menu"
            className={`lg:hidden inline-flex items-center justify-center w-[38px] h-[38px] rounded-lg border transition-colors ${
              isPhilosopher ? 'border-white/15 bg-white/5 text-white' : 'border-[var(--border)] bg-[var(--surface)]'
            }`}
          >
            <Menu className="w-5 h-5" />
          </button>
        </div>
      </div>

      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activeSection={activeSection}
        activePersonaId={activePersonaId}
      />
    </header>
  );
};

export default Header;
