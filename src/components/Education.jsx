import React from 'react';
import { EDUCATION } from '../data/siteContent';

const Education = () => {
  return (
    <div className="w-full pt-12 mt-12 border-t border-[var(--border)]">
      <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--text-secondary)] mb-6">
        Education
      </p>

      <div className="space-y-6">
        {EDUCATION.map((item) => (
          <article
            key={item.degree}
            className="grid grid-cols-1 md:grid-cols-12 gap-2 md:gap-8 items-start"
          >
            <div className="md:col-span-3">
              <span className="text-[14px] font-medium text-[var(--text-secondary)]">
                {item.period}
              </span>
            </div>
            <div className="md:col-span-9">
              <h3 className="heading-card text-[var(--text)]">{item.degree}</h3>
              <p className="text-[14px] font-medium text-[var(--accent)] mt-0.5">{item.major}</p>
              <p className="mt-2 text-[15px] text-[var(--text-secondary)] leading-[1.7] max-w-[60ch]">
                {item.description}
              </p>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};

export default Education;
