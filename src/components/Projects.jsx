import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import gsap from 'gsap';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Maximize2,
  Monitor,
  Smartphone,
  Layers,
  X,
} from 'lucide-react';
import { FEATURED_WORK } from '../data/siteContent';

/**
 * Shared visual helper used by ProjectArchive and ProjectModal for legacy archive projects.
 */
export function ProjectVisual({ project, className = 'aspect-[16/10]' }) {
  const [imgError, setImgError] = useState(false);
  const showImage = Boolean(project.image) && !imgError;

  if (showImage) {
    return (
      <div className={`relative w-full overflow-hidden bg-[#ECECEF] dark:bg-[#22242A] ${className}`}>
        <img
          src={project.image}
          alt={`${project.title} preview`}
          loading="lazy"
          onError={() => setImgError(true)}
          className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.03]"
        />
      </div>
    );
  }

  const accent = project.placeholderAccent || '#2563EB';
  const label = project.placeholderLabel || project.title;
  const sub = project.placeholderSub || project.projectType || 'Digital Product';

  return (
    <div
      className={`relative w-full overflow-hidden flex flex-col items-center justify-center p-8 text-center border-b border-[var(--border)] ${className}`}
      style={{ background: `linear-gradient(145deg, ${accent}18 0%, #F4F5F7 55%, #FAFAFB 100%)` }}
    >
      <p className="font-heading text-[26px] sm:text-[32px] font-semibold tracking-[-0.03em] text-[#18181B]">
        {label}
      </p>
      <p className="mt-1.5 text-[13px] font-medium text-[#52525B] max-w-[28ch]">{sub}</p>
    </div>
  );
}

/**
 * Minimal CSS browser mockup holding a genuine desktop screenshot.
 */
const BrowserFrame = ({ src, alt, displayUrl, dark, onOpen, className = '' }) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={`Enlarge ${alt}`}
    className={`group block w-full text-left rounded-[10px] overflow-hidden border transition-shadow duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
      dark
        ? 'border-white/14 bg-[#14161D] shadow-[0_28px_70px_-24px_rgba(0,0,0,0.8)]'
        : 'border-black/10 bg-white shadow-[0_26px_64px_-24px_rgba(15,23,42,0.28)]'
    } ${className}`}
  >
    <div
      className={`flex items-center gap-2 px-3 h-7 border-b ${
        dark ? 'bg-[#1A1D26] border-white/10' : 'bg-[#F5F5F4] border-black/[0.06]'
      }`}
      aria-hidden="true"
    >
      <span className="flex items-center gap-1.5">
        <span className={`w-2 h-2 rounded-full ${dark ? 'bg-white/22' : 'bg-black/16'}`} />
        <span className={`w-2 h-2 rounded-full ${dark ? 'bg-white/22' : 'bg-black/16'}`} />
        <span className={`w-2 h-2 rounded-full ${dark ? 'bg-white/22' : 'bg-black/16'}`} />
      </span>
      <span
        className={`mx-auto pr-8 text-[10.5px] font-medium truncate ${
          dark ? 'text-white/55' : 'text-black/50'
        }`}
      >
        {displayUrl}
      </span>
    </div>
    <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#ECECEB]">
      <img
        src={src}
        alt={alt}
        loading="eager"
        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
      />
      <span
        className="pointer-events-none absolute right-2.5 bottom-2.5 inline-flex items-center justify-center w-8 h-8 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity"
        aria-hidden="true"
      >
        <Maximize2 className="w-3.5 h-3.5" strokeWidth={2} />
      </span>
    </div>
  </button>
);

/**
 * Minimal CSS mobile device frame holding a genuine 390px mobile screenshot.
 */
const MobileFrame = ({ src, alt, dark, onOpen, className = '' }) => (
  <button
    type="button"
    onClick={onOpen}
    aria-label={`Enlarge ${alt}`}
    className={`group block text-left rounded-[22px] p-[6px] border transition-shadow duration-300 focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] ${
      dark
        ? 'border-white/20 bg-[#111318] shadow-[0_26px_60px_-20px_rgba(0,0,0,0.85)]'
        : 'border-black/15 bg-[#18181B] shadow-[0_24px_54px_-18px_rgba(15,23,42,0.38)]'
    } ${className}`}
  >
    <div className="relative w-full aspect-[390/760] rounded-[16px] overflow-hidden bg-[#ECECEB]">
      <img
        src={src}
        alt={alt}
        loading="lazy"
        className="w-full h-full object-cover object-top transition-transform duration-500 ease-out group-hover:scale-[1.025]"
      />
      <span
        className="pointer-events-none absolute right-2 bottom-2 inline-flex items-center justify-center w-7 h-7 rounded-full bg-black/55 text-white opacity-0 group-hover:opacity-100 transition-opacity"
        aria-hidden="true"
      >
        <Maximize2 className="w-3 h-3" strokeWidth={2} />
      </span>
    </div>
  </button>
);

/**
 * Accessible Lightbox Viewer with keyboard arrows, Escape, mobile swipe, and focus return.
 */
const ScreenshotLightbox = ({ slides, initialIndex, projectTitle, onClose, returnFocusRef }) => {
  const [idx, setIdx] = useState(initialIndex);
  const closeBtnRef = useRef(null);
  const touchX = useRef(null);

  useEffect(() => {
    setIdx(initialIndex);
  }, [initialIndex]);

  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    const focusTarget = returnFocusRef?.current;
    document.body.style.overflow = 'hidden';
    closeBtnRef.current?.focus();

    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') setIdx((prev) => (prev + 1) % slides.length);
      if (e.key === 'ArrowLeft') setIdx((prev) => (prev - 1 + slides.length) % slides.length);
    };
    window.addEventListener('keydown', onKey);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKey);
      focusTarget?.focus?.();
    };
  }, [onClose, returnFocusRef, slides.length]);

  const current = slides[idx] || slides[0];
  if (!current) return null;

  return createPortal(
    <div
      className="fixed inset-0 z-[110] flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm"
      style={{ backgroundColor: 'rgba(10, 11, 14, 0.92)' }}
      role="dialog"
      aria-modal="true"
      aria-label={`${projectTitle} screenshot viewer`}
      onTouchStart={(e) => { touchX.current = e.touches[0].clientX; }}
      onTouchEnd={(e) => {
        if (touchX.current === null) return;
        const dx = e.changedTouches[0].clientX - touchX.current;
        touchX.current = null;
        if (Math.abs(dx) > 48) {
          setIdx((prev) => (dx < 0 ? (prev + 1) % slides.length : (prev - 1 + slides.length) % slides.length));
        }
      }}
    >
      <button
        type="button"
        aria-label="Close screenshot viewer"
        onClick={onClose}
        className="absolute inset-0 cursor-default"
      />

      <div className="relative z-10 w-full max-w-5xl flex flex-col gap-4">
        <div className="flex items-center justify-between gap-4 text-white">
          <div className="min-w-0">
            <p className="font-heading text-[16px] font-semibold truncate">{projectTitle}</p>
            <p className="text-[12.5px] text-white/70">
              {current.label} · {idx + 1} / {slides.length}
            </p>
          </div>
          <div className="flex items-center gap-2 shrink-0">
            {slides.length > 1 && (
              <>
                <button
                  type="button"
                  onClick={() => setIdx((prev) => (prev - 1 + slides.length) % slides.length)}
                  aria-label="Previous screenshot"
                  className="w-10 h-10 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 inline-flex items-center justify-center transition-colors"
                >
                  <ArrowLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => setIdx((prev) => (prev + 1) % slides.length)}
                  aria-label="Next screenshot"
                  className="w-10 h-10 rounded-full border border-white/20 bg-white/10 hover:bg-white/20 inline-flex items-center justify-center transition-colors"
                >
                  <ArrowRight className="w-4 h-4" />
                </button>
              </>
            )}
            <button
              ref={closeBtnRef}
              type="button"
              onClick={onClose}
              aria-label="Close lightbox"
              className="w-10 h-10 rounded-full border border-white/25 bg-white/15 hover:bg-white/25 inline-flex items-center justify-center transition-colors"
            >
              <X className="w-4 h-4" />
            </button>
          </div>
        </div>

        <div className="relative flex items-center justify-center max-h-[78vh] rounded-xl overflow-hidden bg-[#121316]">
          <img
            src={current.src}
            alt={`${projectTitle} — ${current.label}`}
            className={`max-h-[78vh] w-auto object-contain ${
              current.isMobile ? 'max-w-[360px] rounded-[16px]' : 'w-full'
            }`}
          />
        </div>
      </div>
    </div>,
    document.body
  );
};

const VIEW_MODES = [
  { id: 'overview', label: 'Overview', icon: Layers },
  { id: 'desktop', label: 'Desktop', icon: Monitor },
  { id: 'mobile', label: 'Mobile', icon: Smartphone },
];

const Projects = ({ activeProjectId, onActiveProjectChange }) => {
  const [internalIdx, setInternalIdx] = useState(0);
  const [viewMode, setViewMode] = useState(() =>
    typeof window !== 'undefined' && window.innerWidth < 640 ? 'desktop' : 'overview'
  );
  const [lightboxState, setLightboxState] = useState(null);

  const stageRef = useRef(null);
  const textRef = useRef(null);
  const desktopMockRef = useRef(null);
  const mobileMockRef = useRef(null);
  const lastTriggerRef = useRef(null);
  const touchStartX = useRef(null);

  // Sync controlled venture selection if parent triggers it
  const controlledIdx = activeProjectId
    ? FEATURED_WORK.findIndex((p) => p.id === activeProjectId)
    : -1;
  const activeIdx = controlledIdx >= 0 ? controlledIdx : internalIdx;
  const current = FEATURED_WORK[activeIdx] || FEATURED_WORK[0];

  const animateTransition = (nextIdx, nextMode = null) => {
    const prefersReduced =
      typeof window !== 'undefined' && window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const commit = () => {
      if (nextIdx !== null && nextIdx !== activeIdx) {
        setInternalIdx(nextIdx);
        onActiveProjectChange?.(FEATURED_WORK[nextIdx].id);
      }
      if (nextMode !== null) {
        setViewMode(nextMode);
      }
    };

    if (prefersReduced) {
      commit();
      return;
    }

    const targets = [textRef.current, desktopMockRef.current, mobileMockRef.current].filter(Boolean);
    gsap.killTweensOf(targets);

    commit();

    requestAnimationFrame(() => {
      if (textRef.current) {
        gsap.fromTo(
          textRef.current,
          { opacity: 0.25, y: 14 },
          { opacity: 1, y: 0, duration: 0.42, ease: 'power3.out' }
        );
      }
      if (desktopMockRef.current) {
        gsap.fromTo(
          desktopMockRef.current,
          { opacity: 0.35, y: 16, scale: 0.975 },
          { opacity: 1, y: 0, scale: 1, duration: 0.52, ease: 'power3.out' }
        );
      }
      if (mobileMockRef.current) {
        gsap.fromTo(
          mobileMockRef.current,
          { opacity: 0.2, y: 24, scale: 0.96 },
          { opacity: 1, y: 0, scale: 1, duration: 0.56, delay: 0.08, ease: 'power3.out' }
        );
      }
    });
  };

  const goTo = (idx) => {
    const wrapped = (idx + FEATURED_WORK.length) % FEATURED_WORK.length;
    animateTransition(wrapped);
  };

  const switchView = (mode) => {
    if (mode === viewMode) return;
    animateTransition(null, mode);
  };

  const buildLightboxSlides = (project) => {
    const list = [
      { src: project.desktopImage, label: 'Desktop homepage (1440px)', isMobile: false },
    ];
    if (project.detailImage && project.detailImage !== project.desktopImage) {
      list.push({ src: project.detailImage, label: 'Interior view', isMobile: false });
    }
    list.push({ src: project.mobileImage, label: 'Mobile homepage (390px)', isMobile: true });
    return list;
  };

  const openLightbox = (slideIndex, triggerEl) => {
    lastTriggerRef.current = triggerEl || document.activeElement;
    setLightboxState({ slideIndex });
  };

  const isEnvDark = Boolean(current.envDark);
  const progressPct = ((activeIdx + 1) / FEATURED_WORK.length) * 100;

  return (
    <div className="w-full">
      {/* Header row */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-7 sm:mb-9">
        <div className="max-w-xl">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
            02 / Selected Work
          </p>
          <h2 className="heading-section text-[var(--text)]">
            Selected Work<span className="text-[var(--accent)]">.</span>
          </h2>
          <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[var(--text-secondary)]">
            A selection of businesses, platforms and digital experiences I&rsquo;ve helped bring to life.
          </p>
        </div>

        {/* Manual Prev / Next & Progress */}
        <div className="flex items-center gap-3 shrink-0">
          <div className="flex items-center gap-3 mr-1">
            <span className="text-[13px] font-medium tabular-nums text-[var(--text)]">
              {current.number}
              <span className="text-[var(--text-secondary)]"> / 0{FEATURED_WORK.length}</span>
            </span>
            <div className="w-20 h-[2px] bg-[var(--border)] overflow-hidden rounded-full" aria-hidden="true">
              <div
                className="h-full bg-[var(--accent)] transition-all duration-400"
                style={{ width: `${progressPct}%` }}
              />
            </div>
          </div>

          <button
            type="button"
            onClick={() => goTo(activeIdx - 1)}
            aria-label="Previous project"
            className="w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--surface)] inline-flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" strokeWidth={1.8} />
          </button>
          <button
            type="button"
            onClick={() => goTo(activeIdx + 1)}
            aria-label="Next project"
            className="w-10 h-10 rounded-full border border-[var(--border)] bg-[var(--surface)] inline-flex items-center justify-center hover:border-[var(--accent)] hover:text-[var(--accent)] transition-colors"
          >
            <ArrowRight className="w-4 h-4" strokeWidth={1.8} />
          </button>
        </div>
      </div>

      {/* Main Editorial Showcase — 34% / 66% Desktop Split */}
      <div
        ref={stageRef}
        tabIndex={0}
        onKeyDown={(e) => {
          if (e.key === 'ArrowRight') goTo(activeIdx + 1);
          if (e.key === 'ArrowLeft') goTo(activeIdx - 1);
        }}
        onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null) return;
          const dx = e.changedTouches[0].clientX - touchStartX.current;
          touchStartX.current = null;
          if (Math.abs(dx) > 52) goTo(dx < 0 ? activeIdx + 1 : activeIdx - 1);
        }}
        aria-roledescription="carousel"
        aria-label="Selected work showcase"
        className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-lg"
      >
        {/* Right visual composition appears first on mobile for image-led impact */}
        <div
          className="lg:col-span-8 lg:order-2 relative rounded-2xl overflow-hidden transition-all duration-500 p-4 sm:p-6 lg:p-8 min-h-[290px] sm:min-h-[360px] lg:min-h-[405px] flex flex-col justify-between"
          style={{ background: current.envBg }}
        >
          {/* Compact View Mode Toggle */}
          <div className="flex items-center justify-between gap-3 mb-5 relative z-20">
            <span
              className={`text-[11.5px] font-medium tracking-[0.06em] uppercase ${
                isEnvDark ? 'text-white/65' : 'text-black/55'
              }`}
            >
              {current.displayUrl}
            </span>

            <div
              role="group"
              aria-label="Preview layout"
              className={`inline-flex items-center p-1 rounded-full border ${
                isEnvDark
                  ? 'bg-black/30 border-white/15 backdrop-blur-sm'
                  : 'bg-white/75 border-black/10 backdrop-blur-sm'
              }`}
            >
              {VIEW_MODES.map((mode) => {
                const active = viewMode === mode.id;
                return (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => switchView(mode.id)}
                    aria-pressed={active}
                    className={`${mode.id === 'overview' ? 'hidden sm:inline-flex' : 'inline-flex'} items-center gap-1.5 min-h-[30px] px-3 rounded-full text-[12px] font-medium transition-colors ${
                      active
                        ? isEnvDark
                          ? 'bg-white text-[#111318]'
                          : 'bg-[#151518] text-white'
                        : isEnvDark
                          ? 'text-white/75 hover:text-white'
                          : 'text-black/65 hover:text-black'
                    }`}
                  >
                    {React.createElement(mode.icon, { className: 'w-3.5 h-3.5', strokeWidth: 1.8, 'aria-hidden': 'true' })}
                    <span>{mode.label}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Interactive Mockup Canvas */}
          <div className="relative flex-1 flex items-center justify-center my-auto">
            {viewMode === 'desktop' && (
              <div ref={desktopMockRef} className="w-full max-w-[680px] mx-auto">
                <BrowserFrame
                  src={current.desktopImage}
                  alt={`${current.title} desktop homepage`}
                  displayUrl={current.displayUrl}
                  dark={isEnvDark}
                  onOpen={(e) => openLightbox(0, e.currentTarget)}
                />
              </div>
            )}

            {viewMode === 'mobile' && (
              <div ref={mobileMockRef} className="w-[196px] sm:w-[224px] mx-auto">
                <MobileFrame
                  src={current.mobileImage}
                  alt={`${current.title} mobile homepage`}
                  dark={isEnvDark}
                  onOpen={(e) => openLightbox(current.detailImage !== current.desktopImage ? 2 : 1, e.currentTarget)}
                />
              </div>
            )}

            {viewMode === 'overview' && (
              <div className="relative w-full pb-4 sm:pb-6 pr-0 sm:pr-12 lg:pr-16">
                <div ref={desktopMockRef} className="w-full sm:w-[92%]">
                  <BrowserFrame
                    src={current.desktopImage}
                    alt={`${current.title} desktop homepage`}
                    displayUrl={current.displayUrl}
                    dark={isEnvDark}
                    onOpen={(e) => openLightbox(0, e.currentTarget)}
                  />
                </div>
                <div
                  ref={mobileMockRef}
                  className="hidden sm:block w-[124px] md:w-[144px] lg:w-[156px] absolute right-0 sm:right-2 bottom-0 z-10"
                >
                  <MobileFrame
                    src={current.mobileImage}
                    alt={`${current.title} mobile homepage`}
                    dark={isEnvDark}
                    onOpen={(e) => openLightbox(current.detailImage !== current.desktopImage ? 2 : 1, e.currentTarget)}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Left Text Column — Clean Editorial Info */}
        <div ref={textRef} className="lg:col-span-4 lg:order-1 flex flex-col">
          <div className="flex items-center gap-2.5 text-[12.5px] font-medium">
            <span className="text-[var(--accent)] tabular-nums">{current.number}</span>
            <span className="h-3 w-px bg-[var(--border)]" aria-hidden="true" />
            <span className="text-[var(--text-secondary)]">{current.category}</span>
          </div>

          <h3 className="mt-3 font-heading text-[30px] sm:text-[36px] font-semibold tracking-[-0.03em] leading-[1.1] text-[var(--text)]">
            {current.title}
          </h3>

          <p className="mt-2 text-[13.5px] font-medium text-[var(--text)]">
            {current.status === 'Opening Soon' ? (
              <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
                Upcoming Project · Opening Soon
              </span>
            ) : (
              current.role
            )}
          </p>

          <p className="mt-4 text-[15px] leading-[1.72] text-[var(--text-secondary)]">
            {current.description}
          </p>

          {current.highlights?.length > 0 && (
            <ul className="mt-5 space-y-2 border-t border-[var(--border)] pt-5 text-[13.5px] leading-[1.55] text-[var(--text-secondary)]">
              {current.highlights.map((line) => (
                <li key={line} className="flex items-start gap-2.5">
                  <span
                    className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] mt-[7px] shrink-0"
                    aria-hidden="true"
                  />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          )}

          <div className="mt-7 flex flex-wrap items-center gap-4">
            <a
              href={current.liveLink}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14px] font-medium transition-colors"
            >
              <span>Visit Website</span>
              <ArrowUpRight className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" strokeWidth={2} />
            </a>

            <button
              type="button"
              onClick={(e) => openLightbox(0, e.currentTarget)}
              className="inline-flex items-center gap-1.5 min-h-[44px] text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
            >
              <Maximize2 className="w-3.5 h-3.5" strokeWidth={1.8} />
              <span>Full Preview</span>
            </button>
          </div>
        </div>
      </div>

      {/* Compact 4-Project Accessible Index Strip */}
      <div className="mt-10 grid grid-cols-2 lg:grid-cols-4 border-t border-[var(--border)]">
        {FEATURED_WORK.map((project, idx) => {
          const isActive = idx === activeIdx;
          return (
            <button
              key={project.id}
              type="button"
              onClick={() => goTo(idx)}
              className={`group text-left py-4 pr-4 transition-colors border-t-2 -mt-[1px] ${
                isActive
                  ? 'border-[var(--accent)] text-[var(--text)]'
                  : 'border-transparent text-[var(--text-secondary)] hover:text-[var(--text)]'
              }`}
            >
              <span className={`block text-[11.5px] font-medium tabular-nums ${isActive ? 'text-[var(--accent)]' : 'opacity-70'}`}>
                {project.number}
              </span>
              <span className="mt-1 block font-heading text-[15px] sm:text-[16px] font-semibold tracking-[-0.015em] truncate">
                {project.title}
              </span>
              <span className="mt-0.5 block text-[12px] text-[var(--text-secondary)] truncate">
                {project.status === 'Opening Soon' ? 'Opening Soon' : project.category}
              </span>
            </button>
          );
        })}
      </div>

      {lightboxState && (
        <ScreenshotLightbox
          slides={buildLightboxSlides(current)}
          initialIndex={lightboxState.slideIndex}
          projectTitle={current.title}
          onClose={() => setLightboxState(null)}
          returnFocusRef={lastTriggerRef}
        />
      )}
    </div>
  );
};

export default Projects;
