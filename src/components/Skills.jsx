import React, { useState } from 'react';
import { skills } from '../data/portfolioData';

const CATEGORY_META = {
  Frontend: {
    summary: 'Component architecture, SSR/ISR rendering, responsive systems and accessible UI engineering.',
    projects: ['Personal Portfolio', 'Custom Spark', 'NexCart', 'StyleDecor'],
  },
  Backend: {
    summary: 'REST APIs, authentication, RBAC workflows, server-side validation and scalable Node.js services.',
    projects: ['PosBuzz', 'SimpleEarn', 'Care.IO'],
  },
  Database: {
    summary: 'Relational schemas with PostgreSQL & Prisma alongside document modeling and caching in MongoDB & Redis.',
    projects: ['PosBuzz', 'Custom Spark', 'NexCart'],
  },
  Infrastructure: {
    summary: 'Modern deployment pipelines, serverless functions, containerization and cloud storage.',
    projects: ['Personal Portfolio', 'WarmPaws', 'StyleDecor'],
  },
  Automation: {
    summary: 'Version control workflows, payment webhooks, schema validation and third-party API integrations.',
    projects: ['StyleDecor', 'SimpleEarn', 'RecipeFinder'],
  },
  Design: {
    summary: 'Typography systems, Figma collaboration, responsive spacing and search-friendly frontend craft.',
    projects: ['Arch Concept BD', 'Personal Portfolio'],
  },
};

const NODE_POSITIONS = [
  { x: 96, y: 46 },
  { x: 300, y: 30 },
  { x: 504, y: 46 },
  { x: 96, y: 184 },
  { x: 300, y: 200 },
  { x: 504, y: 184 },
];

const Skills = () => {
  const [activeIdx, setActiveIdx] = useState(0);
  const activeGroup = skills[activeIdx] || skills[0];
  const meta = CATEGORY_META[activeGroup.category] || { summary: '', projects: [] };

  return (
    <div className="w-full">
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
          05 / Stack
        </p>
        <h2 className="heading-section text-[var(--text)]">
          Tools behind the work<span className="text-[var(--accent)]">.</span>
        </h2>
        <p className="mt-2.5 text-[15.5px] text-[var(--text-secondary)]">
          Select a layer to inspect the tools and verified applications built with it.
        </p>
      </div>

      {/* Category tabs — clean editorial underline tabs */}
      <div
        className="flex flex-wrap gap-x-6 gap-y-2 border-b border-[var(--border)] mb-10"
        role="tablist"
        aria-label="Engineering stack categories"
      >
        {skills.map((group, idx) => {
          const active = idx === activeIdx;
          return (
            <button
              key={group.category}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setActiveIdx(idx)}
              className={`relative pb-3 text-[14px] font-medium transition-colors whitespace-nowrap ${
                active ? 'text-[var(--text)] font-semibold' : 'text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              {group.category}
              <span
                className={`absolute left-0 right-0 bottom-0 h-[2px] bg-[var(--accent)] transition-transform duration-200 origin-left ${
                  active ? 'scale-x-100' : 'scale-x-0'
                }`}
                aria-hidden="true"
              />
            </button>
          );
        })}
      </div>

      {/* Interactive SVG Hub + Accessible List */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Desktop lightweight SVG architecture diagram */}
        <div className="hidden lg:block lg:col-span-6">
          <svg
            viewBox="0 0 600 230"
            className="w-full h-auto"
            role="img"
            aria-label="Interactive engineering architecture map"
          >
            {skills.map((group, idx) => {
              const pos = NODE_POSITIONS[idx] || { x: 300, y: 115 };
              const isActive = idx === activeIdx;
              return (
                <path
                  key={group.category}
                  d={`M 300 115 Q ${(300 + pos.x) / 2} ${(115 + pos.y) / 2} ${pos.x} ${pos.y}`}
                  fill="none"
                  stroke={isActive ? 'var(--accent)' : 'var(--border)'}
                  strokeWidth={isActive ? 2 : 1.15}
                  strokeDasharray={isActive ? 'none' : '4 4'}
                  className="transition-all duration-300"
                />
              );
            })}

            <rect
              x="218"
              y="90"
              width="164"
              height="50"
              rx="10"
              fill="var(--surface)"
              stroke="var(--accent)"
              strokeWidth="1.4"
            />
            <text
              x="300"
              y="112"
              textAnchor="middle"
              className="fill-[var(--text)] font-heading"
              style={{ fontSize: 12.5, fontWeight: 600 }}
            >
              Product Stack
            </text>
            <text
              x="300"
              y="128"
              textAnchor="middle"
              className="fill-[var(--text-secondary)]"
              style={{ fontSize: 10 }}
            >
              {activeGroup.category}
            </text>

            {skills.map((group, idx) => {
              const pos = NODE_POSITIONS[idx] || { x: 300, y: 115 };
              const isActive = idx === activeIdx;
              return (
                <g
                  key={group.category}
                  onClick={() => setActiveIdx(idx)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      setActiveIdx(idx);
                    }
                  }}
                  role="button"
                  tabIndex={0}
                  className="cursor-pointer focus:outline-none"
                >
                  <rect
                    x={pos.x - 62}
                    y={pos.y - 17}
                    width="124"
                    height="34"
                    rx="17"
                    fill={isActive ? 'var(--accent)' : 'var(--surface)'}
                    stroke={isActive ? 'var(--accent)' : 'var(--border)'}
                    strokeWidth="1.2"
                    className="transition-colors duration-200"
                  />
                  <text
                    x={pos.x}
                    y={pos.y + 4}
                    textAnchor="middle"
                    fill={isActive ? '#FFFFFF' : 'var(--text)'}
                    style={{ fontSize: 11.5, fontWeight: 500 }}
                  >
                    {group.category}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Active Layer Details & Accessible List */}
        <div className="lg:col-span-6">
          <h3 className="font-heading text-[22px] font-semibold text-[var(--text)]">
            {activeGroup.category}
          </h3>
          <p className="mt-2 text-[15px] text-[var(--text-secondary)] leading-[1.7]">
            {meta.summary}
          </p>

          <ul className="mt-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
            {activeGroup.items.map((item) => (
              <li
                key={item.name}
                className="py-3.5 flex items-center justify-between gap-4"
              >
                <span className="flex items-center gap-3 text-[14.5px] font-medium text-[var(--text)]">
                  <span className="text-[18px] text-[var(--text-secondary)] shrink-0" aria-hidden="true">
                    {item.icon}
                  </span>
                  {item.name}
                </span>
                <span className="text-[13px] text-[var(--text-secondary)] text-right">
                  {item.level}
                </span>
              </li>
            ))}
          </ul>

          {meta.projects.length > 0 && (
            <p className="mt-4 text-[13px] text-[var(--text-secondary)]">
              <span className="font-medium text-[var(--text)]">Applied in: </span>
              {meta.projects.join(' · ')}
            </p>
          )}
        </div>
      </div>
    </div>
  );
};

export default Skills;
