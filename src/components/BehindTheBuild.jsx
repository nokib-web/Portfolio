import React, { useState } from 'react';

const STAGES = [
  {
    number: '01',
    title: 'Discover',
    summary: 'Understand the people, problems and business goals before writing code.',
    note: 'Research · Problem framing · Priorities',
  },
  {
    number: '02',
    title: 'Design',
    summary: 'Define the experience, information structure and calm visual direction.',
    note: 'Flows · Wireframes · Visual system',
  },
  {
    number: '03',
    title: 'Engineer',
    summary: 'Develop the application, APIs, database models and integrations cleanly.',
    note: 'Frontend · Backend · Data & APIs',
  },
  {
    number: '04',
    title: 'Launch & Improve',
    summary: 'Deploy reliably, measure real usage and iterate thoughtfully over time.',
    note: 'Deployment · SEO · Iteration',
  },
];

/**
 * Lightweight architectural SVG illustration that evolves from wireframe → deployed UI
 * based on the selected stage.
 */
const StageIllustration = ({ stageIndex }) => {
  const strokeMain = 'var(--text)';
  const strokeMuted = 'var(--border)';
  const accent = 'var(--accent)';

  return (
    <svg
      viewBox="0 0 420 230"
      className="w-full h-auto"
      role="img"
      aria-label={`Product evolution illustration — ${STAGES[stageIndex].title}`}
    >
      {/* Clean canvas frame */}
      <rect
        x="18"
        y="16"
        width="384"
        height="198"
        rx="12"
        fill="var(--surface)"
        stroke={strokeMuted}
        strokeWidth="1.25"
      />

      {/* Top minimal chrome bar */}
      <line x1="18" y1="44" x2="402" y2="44" stroke={strokeMuted} strokeWidth="1" />
      <circle cx="36" cy="30" r="3" fill={strokeMuted} />
      <circle cx="48" cy="30" r="3" fill={strokeMuted} />
      <circle cx="60" cy="30" r="3" fill={stageIndex >= 3 ? accent : strokeMuted} className="transition-colors duration-300" />

      {/* Stage 01: Discover — Problem nodes & connecting line */}
      <g
        style={{
          opacity: stageIndex === 0 ? 1 : 0,
          transition: 'opacity 320ms ease',
        }}
      >
        <path
          d="M 86 128 C 145 78, 220 172, 314 102"
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          strokeDasharray="4 4"
        />
        <circle cx="86" cy="128" r="10" fill="var(--bg)" stroke={accent} strokeWidth="1.75" />
        <circle cx="196" cy="122" r="8" fill="var(--bg)" stroke={strokeMain} strokeWidth="1.5" />
        <circle cx="314" cy="102" r="12" fill={stageIndex === 0 ? 'var(--accent-soft)' : 'none'} stroke={accent} strokeWidth="1.75" />
        <line x1="60" y1="176" x2="170" y2="176" stroke={strokeMuted} strokeWidth="5" strokeLinecap="round" />
        <line x1="60" y1="190" x2="132" y2="190" stroke={strokeMuted} strokeWidth="4" strokeLinecap="round" />
      </g>

      {/* Stage 02: Design — Clean wireframe grid */}
      <g
        style={{
          opacity: stageIndex >= 1 ? 1 : 0,
          transition: 'opacity 360ms ease',
        }}
      >
        <rect
          x="42"
          y="64"
          width="172"
          height="16"
          rx="4"
          fill={stageIndex >= 2 ? 'var(--text)' : 'none'}
          fillOpacity={stageIndex >= 2 ? 0.85 : 0}
          stroke={stageIndex === 1 ? accent : strokeMuted}
          strokeWidth="1.25"
        />
        <rect
          x="42"
          y="92"
          width="136"
          height="8"
          rx="3"
          fill={stageIndex >= 2 ? 'var(--text-secondary)' : 'none'}
          fillOpacity={stageIndex >= 2 ? 0.4 : 0}
          stroke={strokeMuted}
          strokeWidth="1"
        />
        <rect
          x="42"
          y="108"
          width="112"
          height="8"
          rx="3"
          fill={stageIndex >= 2 ? 'var(--text-secondary)' : 'none'}
          fillOpacity={stageIndex >= 2 ? 0.28 : 0}
          stroke={strokeMuted}
          strokeWidth="1"
        />
        <rect
          x="244"
          y="64"
          width="134"
          height="126"
          rx="8"
          fill={stageIndex >= 2 ? 'var(--accent-soft)' : 'none'}
          stroke={stageIndex === 1 ? accent : strokeMuted}
          strokeWidth="1.25"
          strokeDasharray={stageIndex === 1 ? '4 4' : 'none'}
        />
      </g>

      {/* Stage 03: Engineer — Structured modules & CTA */}
      <g
        style={{
          opacity: stageIndex >= 2 ? 1 : 0,
          transition: 'opacity 360ms ease',
        }}
      >
        <rect x="42" y="138" width="90" height="28" rx="6" fill={accent} />
        <rect x="142" y="138" width="76" height="28" rx="6" fill="var(--bg)" stroke={strokeMuted} strokeWidth="1.25" />
        <line x1="262" y1="88" x2="358" y2="88" stroke={accent} strokeWidth="1.5" strokeOpacity="0.65" strokeLinecap="round" />
        <rect x="262" y="102" width="96" height="34" rx="5" fill="var(--surface)" stroke={strokeMuted} strokeWidth="1" />
        <rect x="262" y="146" width="44" height="28" rx="5" fill="var(--surface)" stroke={strokeMuted} strokeWidth="1" />
        <rect x="314" y="146" width="44" height="28" rx="5" fill="var(--surface)" stroke={strokeMuted} strokeWidth="1" />
      </g>

      {/* Stage 04: Launch & Improve — Live indicator & crisp upward trend line */}
      <g
        style={{
          opacity: stageIndex === 3 ? 1 : 0,
          transition: 'opacity 380ms ease',
        }}
      >
        <circle cx="384" cy="30" r="3.5" fill="#16A34A" />
        <path
          d="M 44 190 L 96 184 L 146 187 L 204 176"
          fill="none"
          stroke={accent}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        <circle cx="204" cy="176" r="3.5" fill={accent} />
        <text x="342" y="34" textAnchor="end" fill="var(--text-secondary)" style={{ fontSize: 10, fontWeight: 500 }}>
          LIVE
        </text>
      </g>
    </svg>
  );
};

const BehindTheBuild = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const progressX = (activeIdx / (STAGES.length - 1)) * 100;

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10 sm:mb-12">
        <div className="max-w-xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
            04 / Process
          </p>
          <h2 className="heading-section text-[var(--text)]">
            Behind the build<span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="mt-2.5 text-[15.5px] text-[var(--text-secondary)]">
            How an idea becomes a working product.
          </p>
        </div>
      </div>

      {/* Horizontal SVG path with moving blue dot (desktop) */}
      <div className="hidden md:block relative mb-8 px-1" aria-hidden="true">
        <div className="h-[1px] w-full bg-[var(--border)]" />
        <div
          className="absolute top-0 left-1 h-[2px] -mt-[0.5px] bg-[var(--accent)] transition-all duration-450 ease-out"
          style={{ width: `calc(${progressX}% - 4px)` }}
        />
        <div
          className="absolute top-0 -mt-[5px] w-[11px] h-[11px] rounded-full bg-[var(--accent)] ring-4 ring-[var(--accent-soft)] transition-all duration-450 ease-out"
          style={{ left: `calc(${progressX}% - 5px)` }}
        />
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Selectable 4 Stages */}
        <div className="lg:col-span-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {STAGES.map((stage, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={stage.number}
                type="button"
                onClick={() => setActiveIdx(idx)}
                aria-pressed={isActive}
                className="w-full py-5 text-left flex items-start gap-4 group transition-colors"
              >
                <span
                  className={`text-[12.5px] font-medium tabular-nums mt-1 shrink-0 transition-colors ${
                    isActive ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                  }`}
                >
                  {stage.number}
                </span>
                <div className="min-w-0">
                  <h3
                    className={`font-heading text-[20px] font-semibold tracking-[-0.015em] transition-colors ${
                      isActive ? 'text-[var(--text)]' : 'text-[var(--text-secondary)] group-hover:text-[var(--text)]'
                    }`}
                  >
                    {stage.title}
                  </h3>
                  <p className="mt-1.5 text-[14.5px] leading-[1.65] text-[var(--text-secondary)]">
                    {stage.summary}
                  </p>
                  {isActive && (
                    <p className="mt-2.5 text-[12px] font-medium text-[var(--accent)] tracking-[0.02em]">
                      {stage.note}
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>

        {/* Progressive architectural SVG illustration */}
        <div className="lg:col-span-6">
          <div className="rounded-2xl bg-[var(--bg-alt)] border border-[var(--border)] p-4 sm:p-7">
            <StageIllustration stageIndex={activeIdx} />
            <div className="mt-4 flex items-center justify-between text-[12.5px] text-[var(--text-secondary)]">
              <span className="font-medium text-[var(--text)]">
                Stage {STAGES[activeIdx].number} — {STAGES[activeIdx].title}
              </span>
              <span className="tabular-nums">0{activeIdx + 1} / 04</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BehindTheBuild;
