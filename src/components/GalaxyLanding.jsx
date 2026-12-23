import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, LayoutGrid } from 'lucide-react';
import portraitWebp from '../assets/nokib-portrait.webp';
import portraitJpg from '../assets/nokib-portrait.jpg';
import { IDENTITY, PERSONA_CARDS, VENTURES } from '../data/siteContent';

/**
 * Lightweight, zero-WebGL optional Galaxy View using strictly CSS & SVG.
 */
const GalaxyLanding = ({ onViewModeChange }) => {
  const [activeId, setActiveId] = useState(null);
  const activePersona = PERSONA_CARDS.find((p) => p.id === activeId) || null;

  const stars = useMemo(
    () =>
      Array.from({ length: 40 }).map((_, i) => ({
        id: i,
        cx: ((i * 73 + 17) % 1000) / 10,
        cy: ((i * 41 + 29) % 1000) / 10,
        r: i % 5 === 0 ? 1.3 : 0.75,
        o: i % 3 === 0 ? 0.55 : 0.25,
      })),
    []
  );

  const positions = [
    { top: '12%', left: '50%', x: 50, y: 12 },
    { top: '50%', left: '88%', x: 88, y: 50 },
    { top: '88%', left: '50%', x: 50, y: 88 },
    { top: '50%', left: '12%', x: 12, y: 50 },
  ];

  return (
    <div className="min-h-screen bg-[#0F1117] text-[#F5F5F5] flex flex-col relative overflow-x-hidden">
      <svg className="pointer-events-none fixed inset-0 w-full h-full opacity-70" viewBox="0 0 100 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
        <defs>
          <radialGradient id="g-glow" cx="50%" cy="50%" r="55%">
            <stop offset="0%" stopColor="#2563EB" stopOpacity="0.16" />
            <stop offset="100%" stopColor="#0F1117" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="100" height="100" fill="url(#g-glow)" />
        {stars.map((s) => (
          <circle key={s.id} cx={s.cx} cy={s.cy} r={s.r / 6} fill="#E2E8F0" fillOpacity={s.o} />
        ))}
      </svg>

      <header className="relative z-20 site-container h-16 flex items-center justify-between gap-4">
        <a href="/" className="font-heading text-[18px] font-semibold tracking-[-0.02em] text-white">
          Nokib<span className="text-blue-400">.</span>
        </a>
        <button
          type="button"
          onClick={onViewModeChange}
          className="inline-flex items-center gap-2 min-h-[40px] px-4 rounded-xl border border-white/15 bg-white/5 hover:bg-white/10 text-[13px] font-medium text-white transition-colors"
        >
          <LayoutGrid className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>Standard View</span>
        </button>
      </header>

      <main className="relative z-10 flex-1 site-container py-8 flex flex-col lg:flex-row items-center justify-center gap-12">
        <div className="w-full lg:w-[40%] text-center lg:text-left">
          <h1 className="heading-hero text-white">{IDENTITY.fullName}.</h1>
          <p className="mt-4 text-[16px] text-slate-300 leading-relaxed">
            Founder &amp; CEO at{' '}
            <a href={VENTURES[0].url} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">Upay Ache</a>.
            {' '}Co-Founder at{' '}
            <a href={VENTURES[1].url} target="_blank" rel="noopener noreferrer" className="text-white underline underline-offset-4">NRAT Labs</a>.
          </p>
          <div className="mt-6 rounded-2xl border border-white/10 bg-white/[0.04] p-5 text-left hidden lg:block min-h-[96px]">
            {activePersona ? (
              <>
                <p className="font-heading text-[16px] font-semibold text-white">{activePersona.displayTitle}</p>
                <p className="text-[14px] text-slate-300 mt-1">{activePersona.description}</p>
              </>
            ) : (
              <p className="text-[14px] text-slate-300">
                Select any node to explore the four sides of Nazmul Hasan Nokib.
              </p>
            )}
          </div>
        </div>

        <div className="relative w-full max-w-[460px] aspect-square hidden sm:flex items-center justify-center shrink-0">
          <svg viewBox="0 0 100 100" className="absolute inset-0 w-full h-full pointer-events-none" aria-hidden="true">
            <circle cx="50" cy="50" r="38" fill="none" stroke="rgba(148,163,184,0.22)" strokeWidth="0.35" strokeDasharray="1.5 1.5" />
            {positions.map((pos, idx) => {
              const card = PERSONA_CARDS[idx];
              return (
                <line
                  key={card.id}
                  x1="50"
                  y1="50"
                  x2={pos.x}
                  y2={pos.y}
                  stroke={activeId === card.id ? '#60A5FA' : 'rgba(148,163,184,0.22)'}
                  strokeWidth={activeId === card.id ? '0.6' : '0.3'}
                />
              );
            })}
          </svg>

          <div className="relative z-10 w-28 h-28 rounded-full overflow-hidden border-2 border-white/25 shadow-2xl">
            <picture>
              <source srcSet={portraitWebp} type="image/webp" />
              <img src={portraitJpg} alt={IDENTITY.fullName} className="w-full h-full object-cover object-top" />
            </picture>
          </div>

          {PERSONA_CARDS.map((card, idx) => (
            <Link
              key={card.id}
              to={card.route}
              onMouseEnter={() => setActiveId(card.id)}
              onMouseLeave={() => setActiveId(null)}
              onFocus={() => setActiveId(card.id)}
              onBlur={() => setActiveId(null)}
              style={{ top: positions[idx].top, left: positions[idx].left }}
              className="absolute z-20 -translate-x-1/2 -translate-y-1/2 flex flex-col items-center min-w-[140px] px-4 py-3 rounded-xl border border-white/15 bg-[#161A26] hover:border-blue-400 transition-colors"
            >
              <span className="font-heading text-[14px] font-semibold text-white whitespace-nowrap">{card.displayTitle}</span>
              <span className="text-[11px] text-slate-300 whitespace-nowrap">{card.subtitle}</span>
            </Link>
          ))}
        </div>

        <div className="w-full sm:hidden space-y-3">
          {PERSONA_CARDS.map((card) => (
            <Link key={card.id} to={card.route} className="flex items-center justify-between p-4 rounded-xl border border-white/15 bg-white/[0.04]">
              <div>
                <p className="font-heading text-[16px] font-semibold text-white">{card.displayTitle}</p>
                <p className="text-[13px] text-slate-300">{card.description}</p>
              </div>
              <ArrowRight className="w-4 h-4 text-slate-300 shrink-0" />
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
};

export default GalaxyLanding;
