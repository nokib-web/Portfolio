import React, { useEffect } from 'react';
import { createPortal } from 'react-dom';
import { Link } from 'react-router-dom';
import { X, ArrowRight } from 'lucide-react';
import { PERSONA_CARDS } from '../data/siteContent';

const PersonaSelectorModal = ({ isOpen, onClose }) => {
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

  return createPortal(
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center p-4"
      role="dialog"
      aria-modal="true"
      aria-labelledby="persona-switcher-title"
    >
      <button
        type="button"
        aria-label="Close persona switcher"
        onClick={onClose}
        className="absolute inset-0 bg-black/50 backdrop-blur-xs"
      />

      <div className="relative z-10 w-full max-w-2xl rounded-2xl bg-[var(--surface)] text-[var(--text)] border border-[var(--border)] p-6 sm:p-8 shadow-2xl max-h-[90vh] overflow-y-auto">
        <div className="flex items-start justify-between gap-4 mb-6">
          <div>
            <h2 id="persona-switcher-title" className="font-heading text-[24px] font-semibold tracking-[-0.02em]">
              Four sides of me.
            </h2>
            <p className="text-[14px] text-[var(--text-secondary)] mt-1">
              Choose a perspective to explore.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="inline-flex items-center justify-center w-10 h-10 rounded-lg border border-[var(--border)] hover:bg-[var(--bg)] transition-colors"
          >
            <X className="w-5 h-5" strokeWidth={1.75} aria-hidden="true" />
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {PERSONA_CARDS.map((card) => (
            <Link
              key={card.id}
              to={card.route}
              onClick={onClose}
              className="group rounded-xl border border-[var(--border)] bg-[var(--bg)] overflow-hidden hover:border-[var(--text-secondary)]/50 transition-all"
            >
              <div className="aspect-[16/9] overflow-hidden bg-[#ECECEF] dark:bg-[#22242A]">
                <img
                  src={card.image}
                  alt={card.imageAlt}
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
              </div>
              <div className="p-4 flex items-start justify-between gap-3">
                <div>
                  <h3 className="font-heading text-[16px] font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                    {card.displayTitle}
                  </h3>
                  <p className="text-[13px] text-[var(--text-secondary)] mt-0.5 line-clamp-2">
                    {card.description}
                  </p>
                </div>
                <ArrowRight className="w-4 h-4 text-[var(--text-secondary)] shrink-0 mt-1" strokeWidth={1.75} aria-hidden="true" />
              </div>
            </Link>
          ))}
        </div>

        <div className="mt-5 flex items-center justify-between text-[13px] text-[var(--text-secondary)]">
          <Link to="/" onClick={onClose} className="hover:text-[var(--text)] underline underline-offset-4">
            Return to Homepage
          </Link>
          <span>Esc to close</span>
        </div>
      </div>
    </div>,
    document.body
  );
};

export default PersonaSelectorModal;
