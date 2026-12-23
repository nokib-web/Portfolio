import React, { useRef } from 'react';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { EXPERIENCES } from '../data/siteContent';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const Experience = () => {
  const ref = useRef(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.fromTo(
        '.timeline-progress-line',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.timeline-list',
            start: 'top 78%',
            end: 'bottom 70%',
            scrub: 0.4,
          },
        }
      );

      gsap.fromTo(
        '.timeline-item',
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.08,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.timeline-list',
            start: 'top 82%',
            once: true,
          },
        }
      );
    },
    { scope: ref }
  );

  return (
    <div ref={ref} className="w-full">
      <div className="max-w-2xl mb-10">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
          06 / Experience
        </p>
        <h2 className="heading-section text-[var(--text)]">
          Experience &amp; education<span className="text-[var(--accent)]">.</span>
        </h2>
        <p className="mt-2.5 text-[16px] text-[var(--text-secondary)]">
          Founder roles at Upay Ache and NRAT Labs are highlighted in the Ventures section above.
        </p>
      </div>

      <div className="timeline-list relative pl-7 sm:pl-10">
        {/* Static track */}
        <div
          className="absolute left-2 sm:left-3 top-2 bottom-2 w-px bg-[var(--border)]"
          aria-hidden="true"
        />
        {/* Scroll-animated blue progress line */}
        <div
          className="timeline-progress-line origin-top absolute left-2 sm:left-3 top-2 bottom-2 w-[2px] -ml-[0.5px] bg-[var(--accent)]"
          aria-hidden="true"
        />

        <div className="space-y-9">
          {EXPERIENCES.map((exp, index) => (
            <article
              key={`${exp.company}-${index}`}
              className="timeline-item relative grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8"
            >
              <span
                className="absolute -left-[24px] sm:-left-[32px] top-2 w-2.5 h-2.5 rounded-full bg-[var(--accent)] ring-4 ring-[var(--bg)]"
                aria-hidden="true"
              />
              <div className="md:col-span-3">
                <p className="text-[14px] font-medium text-[var(--text-secondary)]">
                  {exp.period}
                </p>
              </div>
              <div className="md:col-span-9">
                <h3 className="heading-card text-[var(--text)]">{exp.role}</h3>
                <p className="text-[14px] font-medium text-[var(--accent)] mt-0.5">
                  {exp.company}
                </p>
                <p className="mt-2 text-[15px] leading-[1.7] text-[var(--text-secondary)] max-w-[62ch]">
                  {exp.description}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Experience;
