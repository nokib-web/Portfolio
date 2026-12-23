import React from 'react';
import { ArrowDownRight, ArrowUpRight } from 'lucide-react';
import { VENTURES } from '../data/siteContent';

const MONOGRAMS = {
  'upay-ache': { letters: 'UA', bg: '#E8F3FC', fg: '#0B3B66', darkBg: 'rgba(56,189,248,0.14)', darkFg: '#93C5FD' },
  'nrat-labs': { letters: 'NL', bg: '#ECECF0', fg: '#151518', darkBg: 'rgba(255,255,255,0.1)', darkFg: '#F5F5F7' },
};

const Ventures = ({ onSelectWork }) => {
  const handleJumpToWork = (ventureId) => {
    if (typeof onSelectWork === 'function') {
      onSelectWork(ventureId);
    }
    const el = document.getElementById('projects');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <div className="w-full">
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
          01 / Ventures
        </p>
        <h2 className="heading-section text-[var(--text)]">
          Companies I&rsquo;m building<span className="text-[var(--accent)]">.</span>
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-[var(--border)] border-t border-b border-[var(--border)]">
        {VENTURES.map((venture, idx) => {
          const mono = MONOGRAMS[venture.id] || { letters: 'CO', bg: '#F3F3F0', fg: '#151518' };
          return (
            <article
              key={venture.id}
              className={`py-8 sm:py-10 flex flex-col h-full ${
                idx === 0 ? 'md:pr-10 lg:pr-14' : 'md:pl-10 lg:pl-14'
              }`}
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3.5 min-w-0">
                  <span
                    className="inline-flex items-center justify-center w-11 h-11 rounded-lg font-heading text-[14px] font-semibold tracking-[0.04em] shrink-0"
                    style={{
                      backgroundColor: mono.bg,
                      color: mono.fg,
                    }}
                    aria-hidden="true"
                  >
                    {mono.letters}
                  </span>
                  <div className="min-w-0">
                    <h3 className="font-heading text-[22px] sm:text-[24px] font-semibold tracking-[-0.02em] text-[var(--text)] leading-tight">
                      {venture.name}
                    </h3>
                    <p className="text-[13px] font-medium text-[var(--accent)] mt-0.5">
                      {venture.role}
                    </p>
                  </div>
                </div>

                <a
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`Visit ${venture.name}`}
                  className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors shrink-0 mt-1"
                >
                  <span className="hidden sm:inline">{venture.displayUrl}</span>
                  <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                </a>
              </div>

              <p className="mt-5 text-[15px] leading-[1.7] text-[var(--text-secondary)] max-w-[46ch]">
                {venture.description}
              </p>

              <div className="mt-auto pt-6 flex items-center justify-between gap-4">
                <button
                  type="button"
                  onClick={() => handleJumpToWork(venture.id)}
                  className="group inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text)] hover:text-[var(--accent)] transition-colors"
                >
                  <span>See in Selected Work</span>
                  <ArrowDownRight
                    className="w-4 h-4 group-hover:translate-x-0.5 group-hover:translate-y-0.5 transition-transform"
                    strokeWidth={1.8}
                    aria-hidden="true"
                  />
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
};

export default Ventures;
