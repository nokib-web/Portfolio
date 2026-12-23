import React from 'react';
import { ArrowUpRight } from 'lucide-react';
import { CURRENTLY } from '../data/siteContent';

const Currently = () => {
  return (
    <div className="w-full py-10 sm:py-12 border-t border-b border-[var(--border)]">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10 items-start">
        <div className="lg:col-span-2">
          <h2 className="font-heading text-[15px] font-semibold tracking-[-0.01em] text-[var(--text)]">
            Currently<span className="text-[var(--accent)]">.</span>
          </h2>
        </div>

        <dl className="lg:col-span-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-y-5 gap-x-8">
          {CURRENTLY.map((item) => (
            <div key={item.label} className="min-w-0">
              <dt className="text-[11.5px] font-medium uppercase tracking-[0.1em] text-[var(--text-secondary)]">
                {item.label}
              </dt>
              <dd className="mt-1.5 text-[14.5px] font-medium leading-[1.45] text-[var(--text)]">
                {item.href ? (
                  <a
                    href={item.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-1 hover:text-[var(--accent)] transition-colors"
                  >
                    <span>{item.value}</span>
                    <ArrowUpRight
                      className="w-3.5 h-3.5 opacity-60 group-hover:opacity-100 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform"
                      strokeWidth={1.8}
                      aria-hidden="true"
                    />
                  </a>
                ) : (
                  item.value
                )}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
};

export default Currently;
