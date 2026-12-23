import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ArrowDown, ArrowRight, ArrowUpRight, Mail } from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import portraitWebp from '../assets/nokib-portrait.webp';
import portraitJpg from '../assets/nokib-portrait.jpg';
import { IDENTITY, VENTURES } from '../data/siteContent';

gsap.registerPlugin(useGSAP);

const Hero = () => {
  const heroRef = useRef(null);
  const portraitWrapRef = useRef(null);

  // Subtle coordinated entrance (~1.1s); zero blocking when reduced motion is active
  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } });
      tl.fromTo('.hero-eyebrow', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42 }, 0.05)
        .fromTo('.hero-line-1', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.58, ease: 'power4.out' }, 0.1)
        .fromTo('.hero-line-2', { yPercent: 105, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.58, ease: 'power4.out' }, 0.18)
        .fromTo('.hero-blue-dot', { scale: 0, opacity: 0 }, { scale: 1, opacity: 1, duration: 0.35, ease: 'back.out(2)' }, 0.38)
        .fromTo('.hero-portrait-inner', { clipPath: 'inset(8% 0% 0% 0%)', scale: 1.045, opacity: 0.35 }, { clipPath: 'inset(0% 0% 0% 0%)', scale: 1, opacity: 1, duration: 0.78, ease: 'power3.out' }, 0.18)
        .fromTo('.hero-role', { opacity: 0, y: 14 }, { opacity: 1, y: 0, duration: 0.44 }, 0.34)
        .fromTo('.hero-desc', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.44 }, 0.42)
        .fromTo('.hero-cta', { opacity: 0, y: 12 }, { opacity: 1, y: 0, duration: 0.42 }, 0.5)
        .fromTo('.hero-social', { opacity: 0, y: 8 }, { opacity: 1, y: 0, duration: 0.36, stagger: 0.05 }, 0.58);
    },
    { scope: heroRef }
  );

  // Extremely subtle pointer depth (max 4px) on desktop portrait only
  const handlePointerMove = (e) => {
    if (!portraitWrapRef.current || window.matchMedia('(pointer: coarse)').matches) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const rect = portraitWrapRef.current.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width - 0.5) * 8;
    const y = ((e.clientY - rect.top) / rect.height - 0.5) * 8;
    gsap.to(portraitWrapRef.current, { x: x * 0.5, y: y * 0.5, duration: 0.5, ease: 'power2.out' });
  };

  const handlePointerLeave = () => {
    if (!portraitWrapRef.current) return;
    gsap.to(portraitWrapRef.current, { x: 0, y: 0, duration: 0.6, ease: 'power2.out' });
  };

  return (
    <section
      ref={heroRef}
      onMouseMove={handlePointerMove}
      onMouseLeave={handlePointerLeave}
      className="dev-hero w-full relative"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 lg:gap-10 items-center">
        {/* Left column — Identity, concise copy, CTA hierarchy & social links */}
        <div className="lg:col-span-6 xl:col-span-6 flex flex-col">
          <div className="flex items-center gap-4 lg:block">
            {/* Compact mobile portrait beside name */}
            <div className="lg:hidden dev-hero-portrait-mobile w-[92px] h-[108px] sm:w-[112px] sm:h-[132px] overflow-hidden rounded-[12px] bg-[#E8E4DE] dark:bg-[#1E2025] shrink-0">
              <picture>
                <source srcSet={portraitWebp} type="image/webp" />
                <img
                  src={portraitJpg}
                  alt={`Portrait of ${IDENTITY.fullName}`}
                  width={224}
                  height={264}
                  loading="eager"
                  fetchPriority="high"
                  className="w-full h-full object-cover object-[50%_18%]"
                />
              </picture>
            </div>

            <div className="min-w-0">
              <p className="hero-eyebrow text-[11px] sm:text-[12px] font-medium uppercase tracking-[0.16em] text-[var(--text-secondary)] mb-2 lg:mb-3">
                Based in Dhaka, Bangladesh
              </p>

              <h1 className="dev-hero-title text-[var(--text)]">
                <span className="mask-line">
                  <span className="mask-line-inner hero-line-1">Nazmul Hasan</span>
                </span>
                <span className="mask-line">
                  <span className="mask-line-inner hero-line-2">
                    Nokib
                    <span className="hero-blue-dot inline-block text-[var(--accent)]">.</span>
                  </span>
                </span>
              </h1>
            </div>
          </div>

          <p className="hero-role mt-3 sm:mt-4 text-[var(--text)]">
            Developer. Founder. Entrepreneur.
          </p>

          <p className="hero-desc mt-2.5 sm:mt-3.5 text-[15px] sm:text-[16px] leading-[1.66] text-[var(--text-secondary)] max-w-[46ch]">
            I build digital products and businesses that solve everyday problems.
            <br className="hidden sm:inline" /> Founder &amp; CEO at{' '}
            <span className="whitespace-nowrap">
              <a
                href={VENTURES[0].url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-medium text-[var(--text)] hover:text-[var(--accent)]"
              >
                Upay Ache
              </a>
              .
            </span>{' '}
            Co-Founder at{' '}
            <span className="whitespace-nowrap">
              <a
                href={VENTURES[1].url}
                target="_blank"
                rel="noopener noreferrer"
                className="editorial-link font-medium text-[var(--text)] hover:text-[var(--accent)]"
              >
                NRAT Labs
              </a>
              .
            </span>
          </p>

          <div className="hero-cta mt-5 sm:mt-7 flex flex-wrap items-center gap-3 sm:gap-4">
            <a
              href="#projects"
              className="group inline-flex items-center justify-center gap-2 min-h-[44px] sm:min-h-[46px] px-5 sm:px-6 rounded-xl bg-[#2563EB] hover:bg-[#1D4ED8] text-white text-[14.5px] sm:text-[15px] font-medium elev-1 hover:elev-2 hover:-translate-y-0.5 transition-all duration-200"
            >
              <span>Explore My Work</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
            </a>

            <a
              href="#contact"
              className="inline-flex items-center justify-center min-h-[44px] sm:min-h-[46px] px-5 sm:px-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--text-secondary)]/55 hover:-translate-y-0.5 text-[14.5px] sm:text-[15px] font-medium transition-all duration-200"
            >
              Let&rsquo;s Talk
            </a>

            <a
              href={IDENTITY.resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 min-h-[44px] px-1 text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
            >
              <span>Resume</span>
              <ArrowUpRight className="w-4 h-4" strokeWidth={1.75} />
            </a>
          </div>

          <div className="mt-5 sm:mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 text-[13.5px] text-[var(--text-secondary)]">
            <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" className="hero-social inline-flex items-center gap-1.5 hover:text-[var(--text)] hover:-translate-y-0.5 transition-all">
              <FaGithub className="w-[16px] h-[16px]" />
              <span>GitHub</span>
            </a>
            <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" className="hero-social inline-flex items-center gap-1.5 hover:text-[var(--text)] hover:-translate-y-0.5 transition-all">
              <FaLinkedin className="w-[16px] h-[16px]" />
              <span>LinkedIn</span>
            </a>
            <a href={`mailto:${IDENTITY.email}`} className="hero-social inline-flex items-center gap-1.5 hover:text-[var(--text)] hover:-translate-y-0.5 transition-all">
              <Mail className="w-[16px] h-[16px]" strokeWidth={1.75} />
              <span>Email</span>
            </a>
          </div>
        </div>

        {/* Desktop Right Column — Editorial full-bleed style portrait, warm backdrop field, minimal edge */}
        <div className="hidden lg:flex lg:col-span-6 justify-end items-end">
          <figure ref={portraitWrapRef} className="relative z-10 will-change-transform">
            <div className="relative">
              {/* Delicate offset editorial warm color field strictly behind image */}
              <div
                className="pointer-events-none absolute -bottom-3 -right-3 w-full h-full rounded-[6px] bg-[#E8E5DE] dark:bg-[#1C1D22]"
                aria-hidden="true"
              />

              <div className="hero-portrait-inner relative z-10 dev-hero-portrait rounded-[6px] overflow-hidden bg-[#BEB6AC] dark:bg-[#23211E] elev-3">
                <picture>
                  <source srcSet={portraitWebp} type="image/webp" />
                  <img
                    src={portraitJpg}
                    alt={`Portrait of ${IDENTITY.fullName}`}
                    width={900}
                    height={1125}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-[50%_18%]"
                  />
                </picture>
              </div>
            </div>
            <figcaption className="mt-5 flex items-center justify-between text-[11.5px] tracking-[0.06em] uppercase text-[var(--text-secondary)]">
              <span>{IDENTITY.fullName}</span>
              <span>Dhaka · BD</span>
            </figcaption>
          </figure>
        </div>
      </div>

      {/* Subtle scroll cue */}
      <a
        href="#currently"
        className="dev-hero-scroll-hint hidden lg:inline-flex items-center gap-1.5 text-[12px] font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors mt-2 self-start"
      >
        <ArrowDown className="w-3.5 h-3.5" strokeWidth={1.75} />
        <span>Scroll</span>
      </a>
    </section>
  );
};

export default Hero;
