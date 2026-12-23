import React from 'react';
import { IDENTITY } from '../data/siteContent';

const About = () => {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
      <div className="lg:col-span-4">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
          01 / About
        </p>
        <h2 className="heading-section text-[var(--text)]">From ideas to impact.</h2>
        <p lang="bn" className="font-bn text-[15px] text-[var(--text-secondary)] mt-2">
          {IDENTITY.nameBn} · {IDENTITY.location}
        </p>
      </div>

      <div className="lg:col-span-8 space-y-5 text-[16px] sm:text-[17px] leading-[1.75] text-[var(--text-secondary)] max-w-[64ch]">
        <p>
          I am a Dhaka-based technology entrepreneur and full-stack developer, serving as{' '}
          <strong className="font-medium text-[var(--text)]">Founder &amp; CEO of Upay Ache</strong>{' '}
          and <strong className="font-medium text-[var(--text)]">Co-Founder of NRAT Labs</strong>.
        </p>
        <p>
          My work brings together software engineering, product development, and entrepreneurship.
          I focus on identifying everyday friction, building practical web applications and
          e-commerce platforms, and turning concepts into dependable digital businesses.
        </p>
        <p>
          Outside engineering, I spend time writing, reading, cycling across Dhaka, and exploring
          questions about philosophy, faith, science, and human behavior.
        </p>
      </div>
    </div>
  );
};

export default About;
