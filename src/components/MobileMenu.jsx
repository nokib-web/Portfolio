import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, ArrowLeft } from 'lucide-react';
import { IDENTITY, PERSONA_CARDS } from '../data/siteContent';

const MobileMenu = ({ isOpen, onClose, activePersonaId = 'developer', onSwitchPersonaClick }) => {
  useEffect(() => {
    if (!isOpen) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const links =
    activePersonaId === 'home'
      ? [
          { label: 'Work', to: '/developer#projects' },
          { label: 'Writing', to: '/developer/blog' },
          { label: 'About', to: '/developer#experience' },
          { label: 'Contact', href: '#contact' },
        ]
      : activePersonaId === 'writer'
        ? [
            { label: 'Essays', href: '/writer#essays' },
            { label: 'From the Desk', href: '/writer#scraps' },
            { label: 'About', href: '/writer#about' },
            { label: 'Contact', href: '/writer#contact' },
          ]
        : activePersonaId === 'friend'
          ? [
              { label: 'Audio Notes', href: '/friend#audio-rack' },
              { label: 'Stories', href: '/friend#chapters' },
              { label: 'Rituals', href: '/friend#vibe-check' },
              { label: 'Photos', href: '/friend#gallery' },
              { label: 'Say Hi', href: '/friend#contact-box' },
            ]
          : activePersonaId === 'philosopher'
            ? [
                { label: 'Overview', href: '/philosopher#overview' },
                { label: 'Realms of Inquiry', href: '/philosopher#realms' },
                { label: 'Epilogue', href: '/philosopher#epilogue' },
              ]
            : [
                { label: 'Home', href: '/developer#hero' },
                { label: 'Ventures', href: '/developer#ventures' },
                { label: 'Selected Work', href: '/developer#projects' },
                { label: 'Capabilities', href: '/developer#what-i-build' },
                { label: 'Process', href: '/developer#behind-the-build' },
                { label: 'Expertise', href: '/developer#skills' },
                { label: 'Experience', href: '/developer#experience' },
                { label: 'Archive', href: '/developer#archive' },
                { label: 'Blog', to: '/developer/blog' },
                { label: 'Contact', href: '/developer#contact' },
              ];

  return createPortal(
    <div
      className="fixed inset-0 z-[100] md:hidden"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile navigation"
    >
      <button
        type="button"
        aria-label="Close menu"
        onClick={onClose}
        className="absolute inset-0 bg-black/45 backdrop-blur-xs"
      />
      <div className="relative ml-auto w-full max-w-[320px] h-full bg-[var(--surface)] text-[var(--text)] border-l border-[var(--border)] flex flex-col shadow-2xl">
        <div className="flex items-center justify-between px-5 h-16 border-b border-[var(--border)]">
          <Link to="/" onClick={onClose} className="font-heading text-[17px] font-semibold">
            Nokib<span className="text-[var(--accent)]">.</span>
          </Link>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close menu"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border)]"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <nav className="flex-1 overflow-y-auto px-4 py-5 space-y-1">
          {activePersonaId !== 'home' && (
            <Link
              to="/"
              onClick={onClose}
              className="flex items-center gap-2 min-h-[44px] px-3 rounded-lg text-[14px] font-medium text-[var(--text-secondary)] hover:bg-[var(--bg)] hover:text-[var(--text)]"
            >
              <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Main Homepage</span>
            </Link>
          )}

          {links.map((item) =>
            item.to ? (
              <Link
                key={item.label}
                to={item.to}
                onClick={onClose}
                className="flex items-center min-h-[44px] px-3 rounded-lg text-[15px] font-medium hover:bg-[var(--bg)] transition-colors"
              >
                {item.label}
              </Link>
            ) : (
              <a
                key={item.label}
                href={item.href}
                onClick={onClose}
                className="flex items-center min-h-[44px] px-3 rounded-lg text-[15px] font-medium hover:bg-[var(--bg)] transition-colors"
              >
                {item.label}
              </a>
            )
          )}

          <div className="my-4 h-px bg-[var(--border)]" />
          <p className="px-3 pb-1 text-[12px] font-medium text-[var(--text-secondary)]">
            Four sides of me
          </p>

          {PERSONA_CARDS.map((card) => (
            <Link
              key={card.id}
              to={card.route}
              onClick={onClose}
              className={`flex items-center justify-between min-h-[44px] px-3 rounded-lg text-[14px] transition-colors ${
                activePersonaId === card.id
                  ? 'font-semibold text-[var(--accent)] bg-[var(--accent)]/5'
                  : 'text-[var(--text-secondary)] hover:bg-[var(--bg)] hover:text-[var(--text)]'
              }`}
            >
              <span>{card.displayTitle}</span>
              <span className="text-[12px] opacity-60">{card.number}</span>
            </Link>
          ))}

          {onSwitchPersonaClick && (
            <button
              type="button"
              onClick={onSwitchPersonaClick}
              className="mt-4 w-full min-h-[44px] rounded-xl border border-[var(--border)] text-[14px] font-medium hover:bg-[var(--bg)] transition-colors"
            >
              Switch Persona
            </button>
          )}
        </nav>

        <div className="p-5 border-t border-[var(--border)] flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
          <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">GitHub</a>
          <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">LinkedIn</a>
          <a href={IDENTITY.resumeUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">Resume</a>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default MobileMenu;
