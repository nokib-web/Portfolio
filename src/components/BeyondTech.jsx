import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

const OTHER_PERSPECTIVES = [
  {
    title: 'The Writer',
    subtitle: 'Stories, essays and reflections.',
    route: '/writer',
    image: '/images/personas/writer.webp',
    alt: 'Quiet library shelves with books and notebooks',
    cta: 'Read writing',
  },
  {
    title: 'The Friend',
    subtitle: 'Cycling, books, tea and everyday moments.',
    route: '/friend',
    image: '/images/personas/friend.webp',
    alt: 'Peaceful green hills representing travel and everyday adventures',
    cta: 'See personal life',
  },
  {
    title: 'The Thinker',
    subtitle: 'Faith, philosophy, science and society.',
    route: '/philosopher',
    image: '/images/personas/philosopher.webp',
    alt: 'Starry night sky representing reflection and philosophical inquiry',
    cta: 'Explore thoughts',
  },
];

const BeyondTech = () => {
  return (
    <div className="w-full">
      <div className="max-w-xl mb-10 sm:mb-12">
        <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
          09 / Perspectives
        </p>
        <h2 className="heading-section text-[var(--text)]">
          Beyond technology<span className="text-[var(--accent)]">.</span>
        </h2>
        <p className="mt-2.5 text-[15.5px] leading-[1.65] text-[var(--text-secondary)]">
          There is more to me than the products I build.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-7 lg:gap-9">
        {OTHER_PERSPECTIVES.map((item) => (
          <Link
            key={item.route}
            to={item.route}
            className="group block focus-visible:outline focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-xl"
          >
            <div className="aspect-[4/3] w-full overflow-hidden rounded-xl bg-[var(--bg-alt)]">
              <img
                src={item.image}
                alt={item.alt}
                loading="lazy"
                className="w-full h-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.04]"
              />
            </div>

            <div className="mt-4">
              <h3 className="font-heading text-[20px] font-semibold tracking-[-0.015em] text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                {item.title}
              </h3>
              <p className="mt-1 text-[14.5px] leading-[1.6] text-[var(--text-secondary)]">
                {item.subtitle}
              </p>
              <span className="mt-3 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-[var(--text)] group-hover:text-[var(--accent)] transition-colors">
                <span>{item.cta}</span>
                <ArrowRight
                  className="w-3.5 h-3.5 group-hover:translate-x-1 transition-transform"
                  strokeWidth={2}
                  aria-hidden="true"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </div>
  );
};

export default BeyondTech;
