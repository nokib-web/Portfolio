import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowRight,
  ArrowUpRight,
  LayoutGrid,
  Mail,
  Menu,
  Moon,
  Sparkles,
  Sun,
} from 'lucide-react';
import { FaGithub, FaLinkedin } from 'react-icons/fa';
import portraitWebp from '../assets/nokib-portrait.webp';
import portraitJpg from '../assets/nokib-portrait.jpg';
import { IDENTITY, PERSONA_CARDS, SHARED_PROJECTS, VENTURES } from '../data/siteContent';
import { getAllPosts } from '../lib/posts';
import { safeGetStorage, safeSetStorage } from '../config';
import PersonaSelectorModal from './PersonaSelectorModal';
import MobileMenu from './MobileMenu';

const SelectPersona = ({ onViewModeChange }) => {
  const [isDark, setIsDark] = useState(() => safeGetStorage('theme', 'light') === 'dark');
  const [isSwitcherOpen, setIsSwitcherOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [hoveredPersonaId, setHoveredPersonaId] = useState(null);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    if (isDark) {
      document.documentElement.classList.add('dark');
      safeSetStorage('theme', 'dark');
    } else {
      document.documentElement.classList.remove('dark');
      safeSetStorage('theme', 'light');
    }
  }, [isDark]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 18);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const activePersona = PERSONA_CARDS.find((p) => p.id === hoveredPersonaId) || null;
  const featuredProjects = SHARED_PROJECTS.slice(0, 4);
  const latestPosts = getAllPosts().slice(0, 3);

  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--text)] transition-colors duration-200">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[var(--text)] focus:text-[var(--bg)] focus:px-4 focus:py-2 focus:text-sm"
      >
        Skip to main content
      </a>

      {/* Sticky Header */}
      <header
        className={`sticky top-0 z-40 transition-all duration-300 ${
          scrolled
            ? 'h-[58px] bg-[#FAFAF9]/[0.97] dark:bg-[#0D0E10]/[0.97] backdrop-blur-md border-b border-[var(--border)] elev-1'
            : 'h-16 bg-[var(--bg)] border-b border-transparent'
        }`}
      >
        <div className="site-container h-full flex items-center justify-between gap-4">
          <a href="/" className="font-heading text-[18px] font-semibold tracking-[-0.02em] text-[var(--text)] whitespace-nowrap">
            Nokib<span className="text-[var(--accent)]">.</span>
          </a>

          <nav aria-label="Primary" className="hidden md:flex items-center gap-7 text-[14px] font-medium text-[var(--text-secondary)]">
            <a href="/" className="text-[var(--text)]">Home</a>
            <Link to="/developer#projects" className="hover:text-[var(--text)] transition-colors">Work</Link>
            <Link to="/developer/blog" className="hover:text-[var(--text)] transition-colors">Writing</Link>
            <Link to="/developer#experience" className="hover:text-[var(--text)] transition-colors">About</Link>
            <a href="#contact" className="hover:text-[var(--text)] transition-colors">Contact</a>
          </nav>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => setIsSwitcherOpen(true)}
              className="hidden sm:inline-flex items-center gap-1.5 min-h-[36px] px-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[13px] font-medium hover:border-[var(--text-secondary)]/50 transition-colors"
            >
              <LayoutGrid className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
              <span>Personas</span>
            </button>

            <button
              type="button"
              onClick={onViewModeChange}
              aria-label="Open optional Galaxy View"
              title="Galaxy View"
              className="hidden sm:inline-flex items-center justify-center w-[36px] h-[36px] rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors"
            >
              <Sparkles className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setIsDark((prev) => !prev)}
              aria-label={isDark ? 'Switch to light theme' : 'Switch to dark theme'}
              className="inline-flex items-center justify-center w-[38px] h-[38px] sm:w-[36px] sm:h-[36px] rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--text-secondary)]/50 transition-colors"
            >
              {isDark ? <Sun className="w-4 h-4" strokeWidth={1.75} /> : <Moon className="w-4 h-4" strokeWidth={1.75} />}
            </button>

            <button
              type="button"
              onClick={() => setIsMenuOpen(true)}
              aria-label="Open menu"
              className="md:hidden inline-flex items-center justify-center w-[38px] h-[38px] rounded-lg border border-[var(--border)] bg-[var(--surface)]"
            >
              <Menu className="w-5 h-5" strokeWidth={1.75} />
            </button>
          </div>
        </div>
      </header>

      <main id="main-content">
        {/* Hero — compact, balanced, portrait visible immediately */}
        <section className="site-container dev-hero">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7">
              <p className="text-[14px] font-medium text-[var(--text-secondary)] mb-2">
                Hello, I&rsquo;m
              </p>

              <h1 className="dev-hero-title text-[var(--text)]">
                Nazmul Hasan
                <br />
                Nokib<span className="text-[var(--accent)]">.</span>
              </h1>

              <p className="dev-hero-role mt-3 text-[var(--text)]">
                {IDENTITY.shortHeadline}
              </p>

              <p className="mt-3.5 text-[15px] sm:text-[16.5px] leading-[1.68] text-[var(--text-secondary)] max-w-[52ch]">
                I build digital products and businesses that make everyday life simpler. Founder
                &amp; CEO at{' '}
                <a
                  href={VENTURES[0].url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="editorial-link font-medium text-[var(--text)] hover:text-[var(--accent)]"
                >
                  Upay Ache
                </a>{' '}
                and Co-Founder at{' '}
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

              <div className="mt-6 flex flex-wrap items-center gap-3">
                <Link
                  to="/developer"
                  className="group inline-flex items-center gap-2 min-h-[46px] px-6 rounded-xl bg-[var(--accent)] hover:bg-[var(--accent-hover)] text-white text-[15px] font-medium elev-1 hover:-translate-y-0.5 transition-all"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" strokeWidth={2} />
                </Link>
                <a
                  href="#contact"
                  className="inline-flex items-center justify-center min-h-[46px] px-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--text-secondary)]/55 text-[15px] font-medium transition-all"
                >
                  Get in Touch
                </a>
              </div>

              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-[14px] text-[var(--text-secondary)]">
                <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors">
                  <FaGithub className="w-4 h-4" />
                  <span>GitHub</span>
                </a>
                <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 hover:text-[var(--text)] transition-colors">
                  <FaLinkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
                <span className="text-[var(--border)]" aria-hidden="true">|</span>
                <span lang="bn" className="font-bn text-[14px]">{IDENTITY.nameBn}</span>
              </div>
            </div>

            <div className="lg:col-span-5 flex justify-center lg:justify-end">
              <div className="dev-hero-portrait rounded-[22px] overflow-hidden border border-[var(--border)] bg-[#EBEAE6] dark:bg-[#1E2025] elev-3 w-full max-w-[310px] sm:max-w-[350px] lg:max-w-none">
                <picture>
                  <source srcSet={portraitWebp} type="image/webp" />
                  <img
                    src={portraitJpg}
                    alt={`Portrait of ${IDENTITY.fullName}`}
                    width={900}
                    height={1125}
                    loading="eager"
                    fetchPriority="high"
                    className="w-full h-full object-cover object-[50%_22%]"
                  />
                </picture>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Four-Persona Composition */}
        <section
          id="perspectives"
          className="border-t border-[var(--border)] bg-[var(--bg-alt)]/50 section-space"
          onMouseLeave={() => setHoveredPersonaId(null)}
        >
          <div className="site-container">
            <div className="max-w-2xl mb-10">
              <p className="text-[12px] font-medium uppercase tracking-[0.14em] text-[var(--accent)] mb-2">
                One Person · Four Perspectives
              </p>
              <h2 className="heading-section text-[var(--text)]">Four sides of me.</h2>
              <p className="mt-2.5 text-[16px] text-[var(--text-secondary)]">
                Different interests, experiences and perspectives that make me who I am.
              </p>
            </div>

            {/* Desktop interactive split showcase */}
            <div className="hidden lg:grid grid-cols-12 gap-10 items-center">
              {/* Left: Dynamic crossfading preview */}
              <div className="col-span-6">
                <div className="relative aspect-[16/10] rounded-2xl overflow-hidden border border-[var(--border)] bg-[var(--surface)] elev-3">
                  <img
                    key={activePersona ? activePersona.id : 'default'}
                    src={activePersona ? activePersona.image : PERSONA_CARDS[0].image}
                    alt={activePersona ? activePersona.imageAlt : PERSONA_CARDS[0].imageAlt}
                    className="w-full h-full object-cover transition-transform duration-500 scale-[1.01]"
                  />
                  <div className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/85 via-black/50 to-transparent p-6 pt-14 text-white">
                    <p className="text-[12px] font-medium opacity-85">
                      {(activePersona || PERSONA_CARDS[0]).number} · {(activePersona || PERSONA_CARDS[0]).subtitle}
                    </p>
                    <p className="font-heading text-[22px] font-semibold leading-tight mt-0.5">
                      {(activePersona || PERSONA_CARDS[0]).displayTitle}
                    </p>
                  </div>
                </div>
              </div>

              {/* Right: Interactive editorial list */}
              <div className="col-span-6 divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                {PERSONA_CARDS.map((card) => {
                  const isActive = (hoveredPersonaId || 'developer') === card.id;
                  return (
                    <Link
                      key={card.id}
                      to={card.route}
                      onMouseEnter={() => setHoveredPersonaId(card.id)}
                      onFocus={() => setHoveredPersonaId(card.id)}
                      className="group flex items-center justify-between gap-6 py-5 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                    >
                      <div>
                        <p className="text-[12px] font-medium" style={{ color: isActive ? card.accent : 'var(--text-secondary)' }}>
                          {card.number} · {card.subtitle}
                        </p>
                        <h3
                          className={`font-heading text-[24px] font-semibold tracking-[-0.02em] mt-0.5 transition-transform duration-200 ${
                            isActive ? 'text-[var(--text)] translate-x-1' : 'text-[var(--text)]/75'
                          }`}
                        >
                          {card.displayTitle}
                        </h3>
                        <p className="text-[14px] text-[var(--text-secondary)] mt-0.5">
                          {card.description}
                        </p>
                      </div>
                      <ArrowRight
                        className={`w-5 h-5 shrink-0 transition-all duration-200 ${
                          isActive ? 'text-[var(--accent)] translate-x-1' : 'text-[var(--text-secondary)]/50'
                        }`}
                        strokeWidth={1.75}
                      />
                    </Link>
                  );
                })}
              </div>
            </div>

            {/* Mobile/Tablet compact touch-friendly image cards */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:hidden gap-4">
              {PERSONA_CARDS.map((card) => (
                <Link
                  key={card.id}
                  to={card.route}
                  className="group flex flex-row rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden elev-1"
                >
                  <div className="w-[116px] sm:w-[140px] shrink-0 overflow-hidden bg-[#ECECEF] dark:bg-[#22242A]">
                    <img src={card.image} alt={card.imageAlt} className="w-full h-full object-cover" />
                  </div>
                  <div className="flex flex-col justify-center flex-1 p-4">
                    <span className="text-[11px] font-medium" style={{ color: card.accent }}>
                      {card.number}
                    </span>
                    <h3 className="heading-card text-[var(--text)] mt-0.5">{card.displayTitle}</h3>
                    <p className="text-[13px] text-[var(--text-secondary)] mt-1 line-clamp-2">{card.description}</p>
                    <span className="mt-2 inline-flex items-center gap-1 text-[13px] font-medium text-[var(--text)]">
                      {card.cta} <ArrowRight className="w-3.5 h-3.5" />
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>

        {/* Current Ventures Preview */}
        <section className="border-t border-[var(--border)] section-space">
          <div className="site-container">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <h2 className="heading-section text-[var(--text)]">Current ventures.</h2>
              <Link to="/developer#ventures" className="inline-flex items-center gap-1 text-[14px] font-medium text-[var(--accent)] shrink-0">
                <span>Interactive walkthrough</span>
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {VENTURES.map((venture) => (
                <a
                  key={venture.id}
                  href={venture.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group rounded-2xl border border-[var(--border)] bg-[var(--surface)] overflow-hidden hover:border-[var(--text-secondary)]/45 hover:elev-2 transition-all"
                >
                  <div className="aspect-[16/10] bg-[var(--bg)] overflow-hidden border-b border-[var(--border)]">
                    <img
                      src={venture.previewImage}
                      alt={`${venture.name} website preview`}
                      className="w-full h-full object-cover object-top group-hover:scale-[1.03] transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6 sm:p-7">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[12.5px] font-medium text-[var(--accent)]">{venture.role}</p>
                        <h3 className="font-heading text-[22px] font-semibold mt-0.5">{venture.name}</h3>
                      </div>
                      <ArrowUpRight className="w-5 h-5 text-[var(--text-secondary)] group-hover:text-[var(--accent)] shrink-0" />
                    </div>
                    <p className="mt-2.5 text-[14.5px] text-[var(--text-secondary)] leading-[1.65]">
                      {venture.description}
                    </p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Selected Work & Writing */}
        <section className="border-t border-[var(--border)] bg-[var(--bg-alt)]/50 section-space">
          <div className="site-container">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16">
              <div className="lg:col-span-7">
                <div className="flex items-baseline justify-between gap-4 mb-6">
                  <h2 className="heading-section text-[var(--text)]">Selected work</h2>
                  <Link to="/developer#projects" className="text-[14px] font-medium text-[var(--accent)] shrink-0">All projects</Link>
                </div>
                <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {featuredProjects.map((project) => (
                    <a
                      key={project.slug}
                      href={project.liveLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group flex items-center justify-between gap-4 py-4"
                    >
                      <div className="min-w-0">
                        <h3 className="font-heading text-[18px] font-semibold group-hover:text-[var(--accent)] transition-colors">
                          {project.title}
                        </h3>
                        <p className="text-[14px] text-[var(--text-secondary)] truncate">
                          {project.role} · {project.projectType}
                        </p>
                      </div>
                      <ArrowUpRight className="w-4 h-4 text-[var(--text-secondary)] group-hover:text-[var(--accent)] shrink-0" />
                    </a>
                  ))}
                </div>
                <p className="mt-4 text-[14px]">
                  <a href="/ecommerce-development" className="text-[var(--text-secondary)] hover:text-[var(--text)] underline underline-offset-4">
                    View e-commerce development portfolio
                  </a>
                </p>
              </div>

              <div className="lg:col-span-5">
                <div className="flex items-baseline justify-between gap-4 mb-6">
                  <h2 className="heading-section text-[var(--text)]">Writing</h2>
                  <Link to="/developer/blog" className="text-[14px] font-medium text-[var(--accent)] shrink-0">All articles</Link>
                </div>
                <div className="divide-y divide-[var(--border)] border-t border-b border-[var(--border)]">
                  {latestPosts.map((post) => {
                    const isBn = (post.tags || []).some((t) => t.toLowerCase() === 'bangla');
                    return (
                      <Link key={post.slug} to={`/developer/blog/${post.slug}`} className="group block py-4">
                        <p className="text-[13px] text-[var(--text-secondary)]">{post.date} · {post.readTime} min read</p>
                        <h3 className={`mt-1 text-[17px] font-semibold group-hover:text-[var(--accent)] transition-colors leading-snug ${isBn ? 'font-bn' : 'font-heading'}`}>
                          {post.title}
                        </h3>
                      </Link>
                    );
                  })}
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>

      <footer id="contact" className="border-t border-[var(--border)] bg-[var(--surface)]">
        <div className="site-container py-14 sm:py-16">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8">
            <div>
              <h2 className="heading-section">Let&rsquo;s build something meaningful.</h2>
              <a href={`mailto:${IDENTITY.email}`} className="mt-4 inline-flex items-center gap-2 text-[16px] font-medium text-[var(--accent)] hover:text-[var(--accent-hover)]">
                <Mail className="w-4 h-4" />
                <span>{IDENTITY.email}</span>
              </a>
            </div>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-[14px] text-[var(--text-secondary)]">
              <a href={IDENTITY.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">GitHub</a>
              <a href={IDENTITY.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">LinkedIn</a>
              <a href={VENTURES[0].url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">Upay Ache</a>
              <a href={VENTURES[1].url} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--text)]">NRAT Labs</a>
            </div>
          </div>
          <div className="mt-10 pt-6 border-t border-[var(--border)] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-[13px] text-[var(--text-secondary)]">
            <p>© {new Date().getFullYear()} {IDENTITY.fullName} · {IDENTITY.location}</p>
            <div className="flex flex-wrap gap-4">
              <Link to="/developer" className="hover:text-[var(--text)]">Developer</Link>
              <Link to="/writer" className="hover:text-[var(--text)]">Writer</Link>
              <Link to="/friend" className="hover:text-[var(--text)]">Friend</Link>
              <Link to="/philosopher" className="hover:text-[var(--text)]">Deep Thinker</Link>
              <button type="button" onClick={onViewModeChange} className="hover:text-[var(--text)]">Galaxy View</button>
            </div>
          </div>
        </div>
      </footer>

      <PersonaSelectorModal isOpen={isSwitcherOpen} onClose={() => setIsSwitcherOpen(false)} />
      <MobileMenu
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        activePersonaId="home"
        onSwitchPersonaClick={() => { setIsMenuOpen(false); setIsSwitcherOpen(true); }}
      />
    </div>
  );
};

export default SelectPersona;
