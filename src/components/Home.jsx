import React, { useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight } from 'lucide-react';
import Hero from './Hero';
import Currently from './Currently';
import Ventures from './Ventures';
import Projects from './Projects';
import WhatIBuild from './WhatIBuild';
import BehindTheBuild from './BehindTheBuild';
import Skills from './Skills';
import Experience from './Experience';
import Education from './Education';
import ProjectArchive from './ProjectArchive';
import BeyondTech from './BeyondTech';
import Contact from './Contact';
import Footer from './Footer';
import { getAllPosts } from '../lib/posts';

gsap.registerPlugin(useGSAP, ScrollTrigger);

const LatestArticles = () => {
  const latest = getAllPosts().slice(0, 3);

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
        <div>
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
            08 / Writing
          </p>
          <h2 className="heading-section text-[var(--text)]">
            Latest articles<span className="text-[var(--accent)]">.</span>
          </h2>
        </div>
        <Link
          to="/developer/blog"
          className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)] shrink-0"
        >
          <span>All articles</span>
          <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
        </Link>
      </div>

      <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
        {latest.map((post) => {
          const isBn = (post.tags || []).some((t) => t.toLowerCase() === 'bangla');
          return (
            <Link
              key={post.slug}
              to={`/developer/blog/${post.slug}`}
              className="group py-6 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8 items-start"
            >
              <p className="md:col-span-3 text-[13.5px] text-[var(--text-secondary)]">
                {post.date} · {post.readTime} min read
              </p>
              <div className="md:col-span-8">
                <h3
                  className={`text-[19px] sm:text-[21px] font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors leading-snug ${
                    isBn ? 'font-bn' : 'font-heading'
                  }`}
                >
                  {post.title}
                </h3>
                <p className={`mt-1.5 text-[14.5px] text-[var(--text-secondary)] leading-[1.65] line-clamp-2 ${isBn ? 'font-bn' : ''}`}>
                  {post.description}
                </p>
              </div>
              <span className="hidden md:inline-flex md:col-span-1 justify-end mt-1.5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] group-hover:translate-x-1 transition-all">
                <ArrowRight className="w-4 h-4" strokeWidth={1.9} aria-hidden="true" />
              </span>
            </Link>
          );
        })}
      </div>
    </div>
  );
};

const Home = () => {
  const pageRef = useRef(null);
  const [selectedWorkId, setSelectedWorkId] = useState(null);

  useGSAP(
    () => {
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

      gsap.utils.toArray('.editorial-reveal').forEach((section) => {
        gsap.fromTo(
          section,
          { opacity: 0, y: 18 },
          {
            opacity: 1,
            y: 0,
            duration: 0.58,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: section,
              start: 'top 87%',
              once: true,
            },
          }
        );
      });
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef}>
      {/* 01. Hero */}
      <div className="site-container">
        <section id="hero" className="scroll-mt-20">
          <Hero />
        </section>
      </div>

      {/* 02. Currently — compact information strip */}
      <section id="currently" className="scroll-mt-20">
        <div className="site-container">
          <Currently />
        </div>
      </section>

      {/* 03. My Ventures */}
      <section id="ventures" className="scroll-mt-20">
        <div className="site-container section-space editorial-reveal">
          <Ventures onSelectWork={setSelectedWorkId} />
        </div>
      </section>

      {/* 04. Selected Work — EXACTLY four projects */}
      <section id="projects" className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-alt)]/65">
        <div className="site-container section-space editorial-reveal">
          <Projects
            activeProjectId={selectedWorkId}
            onActiveProjectChange={setSelectedWorkId}
          />
        </div>
      </section>

      {/* 05. What I Build */}
      <section id="what-i-build" className="scroll-mt-20 border-t border-[var(--border)]">
        <div className="site-container section-space editorial-reveal">
          <WhatIBuild onSelectWork={setSelectedWorkId} />
        </div>
      </section>

      {/* 06. Behind the Build */}
      <section id="behind-the-build" className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-alt)]/65">
        <div className="site-container section-space editorial-reveal">
          <BehindTheBuild />
        </div>
      </section>

      {/* 07. Engineering Stack */}
      <section id="skills" className="scroll-mt-20 border-t border-[var(--border)]">
        <div className="site-container section-space editorial-reveal">
          <Skills />
        </div>
      </section>

      {/* 08. Experience & Education */}
      <section id="experience" className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-alt)]/65">
        <div className="site-container section-space editorial-reveal">
          <Experience />
          <div id="education" className="scroll-mt-20">
            <Education />
          </div>
        </div>
      </section>

      {/* 09. Project Archive */}
      <section id="archive" className="scroll-mt-20 border-t border-[var(--border)]">
        <div className="site-container section-space editorial-reveal">
          <ProjectArchive />
        </div>
      </section>

      {/* 10. Latest Writing */}
      <section id="articles" className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-alt)]/65">
        <div className="site-container section-space editorial-reveal">
          <LatestArticles />
        </div>
      </section>

      {/* 11. Beyond Technology */}
      <section id="beyond" className="scroll-mt-20 border-t border-[var(--border)]">
        <div className="site-container section-space editorial-reveal">
          <BeyondTech />
        </div>
      </section>

      {/* 12. Contact */}
      <section id="contact" className="scroll-mt-20 border-t border-[var(--border)] bg-[var(--bg-alt)]/65">
        <div className="site-container section-space editorial-reveal">
          <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
            10 / Contact
          </p>
          <Contact />
        </div>
      </section>

      {/* 13. Footer */}
      <div className="site-container">
        <Footer />
      </div>
    </div>
  );
};

export default Home;
