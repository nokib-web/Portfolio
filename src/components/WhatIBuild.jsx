import React, { useState } from 'react';
import { ArrowDownRight, ArrowRight, ChevronDown } from 'lucide-react';

const CAPABILITIES = [
  {
    number: '01',
    title: 'Digital Products',
    description:
      'Turning practical everyday problems into focused digital platforms from early concept through launch.',
    image: '/images/projects/upayache-desktop.webp',
    alt: 'Upay Ache home services platform interface',
    targetId: 'upay-ache',
    linkLabel: 'See Upay Ache',
  },
  {
    number: '02',
    title: 'E-commerce Platforms',
    description:
      'Product discovery, catalog filtering, cart flows, booking journeys and integrated payment workflows.',
    image: '/images/projects/upayache-detail.webp',
    alt: 'Upay Ache service discovery and catalog view',
    targetId: 'upay-ache',
    linkLabel: 'See Upay Ache',
  },
  {
    number: '03',
    title: 'Business Websites',
    description:
      'Editorial company websites built for clarity, visual craft, mobile readability and search visibility.',
    image: '/images/projects/archconceptbd-desktop.webp',
    alt: 'Arch Concept BD architectural website showcase',
    targetId: 'arch-concept-bd',
    linkLabel: 'See Arch Concept BD',
  },
  {
    number: '04',
    title: 'Automation & Integrations',
    description:
      'Connecting APIs, webhooks, payment gateways, authentication systems and operational workflows.',
    image: '/images/projects/nratlabs-detail.webp',
    alt: 'NRAT Labs digital solutions and capabilities view',
    targetId: 'nrat-labs',
    linkLabel: 'See NRAT Labs',
  },
  {
    number: '05',
    title: 'Web Applications',
    description:
      'Full-stack React, Next.js and Node.js applications with relational or document databases and role-based access.',
    image: '/images/projects/nratlabs-desktop.webp',
    alt: 'NRAT Labs web engineering platform preview',
    targetId: 'nrat-labs',
    linkLabel: 'See NRAT Labs',
  },
];

const WhatIBuild = ({ onSelectWork }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState(0);
  const active = CAPABILITIES[activeIdx] || CAPABILITIES[0];

  const handleJump = (targetId) => {
    if (typeof onSelectWork === 'function') {
      onSelectWork(targetId);
    }
    const el = document.getElementById('projects');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="w-full">
      <div className="max-w-2xl mb-10 sm:mb-12">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
          03 / Capabilities
        </p>
        <h2 className="heading-section text-[var(--text)]">
          What I build<span className="text-[var(--accent)]">.</span>
        </h2>
      </div>

      {/* Desktop: Editorial typographic rows + live contextual visual */}
      <div className="hidden lg:grid lg:grid-cols-12 gap-12 items-start">
        <div className="lg:col-span-7 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
          {CAPABILITIES.map((cap, idx) => {
            const isActive = idx === activeIdx;
            return (
              <div
                key={cap.number}
                onMouseEnter={() => setActiveIdx(idx)}
                onFocus={() => setActiveIdx(idx)}
                onClick={() => setActiveIdx(idx)}
                role="button"
                tabIndex={0}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    setActiveIdx(idx);
                  }
                }}
                className="group py-6 flex items-center justify-between gap-6 cursor-pointer focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)]"
              >
                <div className="flex items-baseline gap-5 min-w-0">
                  <span
                    className={`text-[12.5px] font-medium tabular-nums shrink-0 transition-colors ${
                      isActive ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'
                    }`}
                  >
                    {cap.number}
                  </span>
                  <h3
                    className={`font-heading text-[26px] xl:text-[30px] font-semibold tracking-[-0.025em] transition-all duration-250 ${
                      isActive
                        ? 'text-[var(--text)] translate-x-1.5'
                        : 'text-[var(--text-secondary)] group-hover:text-[var(--text)]'
                    }`}
                  >
                    {cap.title}
                  </h3>
                </div>

                <ArrowRight
                  className={`w-5 h-5 shrink-0 transition-all duration-250 ${
                    isActive
                      ? 'text-[var(--accent)] translate-x-1 opacity-100'
                      : 'text-[var(--text-secondary)] opacity-45 group-hover:opacity-90'
                  }`}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>
            );
          })}
        </div>

        <div className="lg:col-span-5 lg:sticky lg:top-24">
          <div className="rounded-xl overflow-hidden bg-[var(--bg-alt)] border border-[var(--border)] aspect-[16/10] elev-2">
            <img
              key={active.image}
              src={active.image}
              alt={active.alt}
              loading="lazy"
              className="w-full h-full object-cover object-top transition-opacity duration-300"
            />
          </div>
          <p className="mt-5 text-[15px] leading-[1.7] text-[var(--text-secondary)]">
            {active.description}
          </p>
          <button
            type="button"
            onClick={() => handleJump(active.targetId)}
            className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] transition-colors"
          >
            <span>{active.linkLabel}</span>
            <ArrowDownRight className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
          </button>
        </div>
      </div>

      {/* Mobile / Tablet: Accessible expandable rows */}
      <div className="lg:hidden divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {CAPABILITIES.map((cap, idx) => {
          const isOpen = mobileOpenIdx === idx;
          return (
            <div key={cap.number}>
              <button
                type="button"
                aria-expanded={isOpen}
                onClick={() => setMobileOpenIdx(isOpen ? -1 : idx)}
                className="w-full py-5 flex items-center justify-between gap-4 text-left"
              >
                <div className="flex items-baseline gap-3.5 min-w-0">
                  <span className={`text-[12px] font-medium tabular-nums ${isOpen ? 'text-[var(--accent)]' : 'text-[var(--text-secondary)]'}`}>
                    {cap.number}
                  </span>
                  <span className="font-heading text-[20px] font-semibold tracking-[-0.02em] text-[var(--text)]">
                    {cap.title}
                  </span>
                </div>
                <ChevronDown
                  className={`w-4 h-4 text-[var(--text-secondary)] transition-transform duration-200 shrink-0 ${
                    isOpen ? 'rotate-180 text-[var(--accent)]' : ''
                  }`}
                  strokeWidth={2}
                />
              </button>

              {isOpen && (
                <div className="pb-6 pl-7 space-y-4">
                  <div className="rounded-lg overflow-hidden border border-[var(--border)] aspect-[16/10] bg-[var(--bg-alt)]">
                    <img
                      src={cap.image}
                      alt={cap.alt}
                      loading="lazy"
                      className="w-full h-full object-cover object-top"
                    />
                  </div>
                  <p className="text-[14.5px] leading-[1.68] text-[var(--text-secondary)]">
                    {cap.description}
                  </p>
                  <button
                    type="button"
                    onClick={() => handleJump(cap.targetId)}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--accent)]"
                  >
                    <span>{cap.linkLabel}</span>
                    <ArrowDownRight className="w-4 h-4" strokeWidth={1.9} />
                  </button>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default WhatIBuild;
