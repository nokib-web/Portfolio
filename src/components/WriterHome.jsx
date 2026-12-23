import React, { useEffect, useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Check, Copy, Mail, Search } from 'lucide-react';
import { appConfig } from '../config';
import { IDENTITY } from '../data/siteContent';

const formatDate = (dateStr) => {
  if (!dateStr) return 'Recent';
  const d = new Date(dateStr);
  if (Number.isNaN(d.getTime())) return dateStr;
  return d.toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
};

const localDeskImages = [
  '/images/philosopher/retro_storybook_library.jpg',
  '/images/philosopher/retro_storybook_forest.jpg',
  '/images/philosopher/retro_nature_thinker.jpg',
  '/images/philosopher/retro_cosmic_horizon.jpg',
];

const WriterHome = ({ persona }) => {
  const [essays, setEssays] = useState(persona?.essays || []);
  const [epigraph, setEpigraph] = useState(persona?.epigraph || null);
  const [skills, setSkills] = useState(persona?.skills || []);
  const [gallery, setGallery] = useState(persona?.gallery || []);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [copiedEmail, setCopiedEmail] = useState(false);

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${appConfig.apiBaseUrl}/api/blogs?personaId=writer`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) setEssays(data);
      })
      .catch(() => {});

    fetch(`${appConfig.apiBaseUrl}/api/personas`, { signal: controller.signal })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          const dbWriter = data.find((p) => p.personaId === 'writer' || p.id === 'writer');
          if (dbWriter?.epigraph?.quote) setEpigraph(dbWriter.epigraph);
          if (Array.isArray(dbWriter?.skills) && dbWriter.skills.length > 0) setSkills(dbWriter.skills);
          if (Array.isArray(dbWriter?.gallery) && dbWriter.gallery.length > 0) setGallery(dbWriter.gallery);
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const categories = useMemo(() => {
    const tagSet = new Set();
    essays.forEach((e) => (e.tags || []).forEach((t) => tagSet.add(t)));
    return ['All', ...tagSet];
  }, [essays]);

  const filteredEssays = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return essays.filter((e) => {
      const matchesCat =
        selectedCategory === 'All' ||
        (e.tags || []).some((t) => t.toLowerCase() === selectedCategory.toLowerCase());
      const matchesQuery =
        !q ||
        (e.title || '').toLowerCase().includes(q) ||
        (e.excerpt || e.description || '').toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [essays, selectedCategory, searchQuery]);

  const featuredEssay = filteredEssays[0] || null;
  const archiveEssays = filteredEssays.slice(1);

  const handleCopyEmail = () => {
    navigator.clipboard?.writeText(IDENTITY.email);
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5] dark:bg-[#141513] text-[#18181B] dark:text-[#F5F5F3] transition-colors duration-200">
      <div className="site-container py-12 sm:py-16 lg:py-20 space-y-16 sm:space-y-24">
        {/* Hero */}
        <section id="hero" className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-7">
            <p className="text-[14px] font-medium text-[#3F6212] dark:text-lime-400 mb-2">
              Writer · Stories &amp; Essays
            </p>
            <h1 className="heading-hero">
              {persona?.tagline || 'Here are my thoughts.'}
            </h1>
            <p className="mt-5 text-[16px] sm:text-[17px] text-[#52525B] dark:text-stone-300 leading-[1.75] max-w-[56ch]">
              {persona?.heroIntro ||
                'I believe words are the most careful medium we have. I write to think clearly, share observations, and explore everyday human experience.'}
            </p>

            {epigraph?.quote && (
              <blockquote className="mt-8 pl-5 border-l-2 border-[#3F6212] dark:border-lime-400 max-w-xl">
                <p className="text-[16px] font-medium text-[#27272A] dark:text-stone-100 leading-relaxed">
                  &ldquo;{epigraph.quote}&rdquo;
                </p>
                {epigraph.attribution && (
                  <footer className="mt-1.5 text-[13px] text-[#52525B] dark:text-stone-400">
                    {epigraph.attribution}
                  </footer>
                )}
              </blockquote>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-[#E7E5DE] dark:border-white/10 shadow-card bg-[#ECEAE2] dark:bg-[#1E201C]">
              <img
                src="/images/personas/writer.webp"
                alt="Books and quiet literary workspace"
                loading="eager"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </section>

        {/* Essays */}
        <section id="essays" className="scroll-mt-24 pt-12 border-t border-[#E7E5DE] dark:border-white/10">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
            <div>
              <h2 className="heading-section">Essays &amp; reflections.</h2>
              <p className="mt-2 text-[16px] text-[#52525B] dark:text-stone-300">
                Long-form notes on reading, clarity, solitude, and memory.
              </p>
            </div>

            <div className="relative w-full md:w-72">
              <Search className="w-4 h-4 text-[#71717A] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.75} aria-hidden="true" />
              <label htmlFor="writer-search" className="sr-only">Search essays</label>
              <input
                id="writer-search"
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search essays..."
                className="w-full min-h-[42px] pl-10 pr-3.5 rounded-xl text-[14px] border border-[#E0DDD4] dark:border-white/15 bg-white dark:bg-[#1B1D19] focus:border-[#3F6212] focus:outline-none"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-2 mb-10">
            {categories.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => setSelectedCategory(cat)}
                className={`min-h-[38px] px-4 rounded-full text-[13px] font-medium border transition-colors ${
                  selectedCategory === cat
                    ? 'bg-[#3F6212] text-white border-[#3F6212]'
                    : 'bg-white dark:bg-[#1B1D19] border-[#E0DDD4] dark:border-white/15 text-[#52525B] dark:text-stone-300 hover:border-[#3F6212]/60'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {!featuredEssay ? (
            <p className="py-12 text-center rounded-2xl border border-dashed border-[#D6D3C9] dark:border-white/15 text-[14px] text-[#52525B] dark:text-stone-400">
              No essays match your search.
            </p>
          ) : (
            <>
              {/* Featured Essay */}
              <article className="rounded-2xl border border-[#E7E5DE] dark:border-white/12 bg-white dark:bg-[#1B1D19] p-7 sm:p-10 mb-8 shadow-soft">
                <div className="flex flex-wrap items-center gap-2 text-[13px] text-[#52525B] dark:text-stone-400 mb-3">
                  <span className="font-semibold text-[#3F6212] dark:text-lime-400">Featured</span>
                  <span>· {formatDate(featuredEssay.date || featuredEssay.createdAt)}</span>
                  {featuredEssay.readTime && <span>· {featuredEssay.readTime}</span>}
                </div>
                <h3 className="font-heading text-[24px] sm:text-[32px] font-semibold leading-[1.2] tracking-[-0.02em] max-w-3xl">
                  <Link
                    to={`/writer/blog/${featuredEssay.slug}`}
                    className="hover:text-[#3F6212] dark:hover:text-lime-400 transition-colors"
                  >
                    {featuredEssay.title}
                  </Link>
                </h3>
                <p className="mt-4 text-[16px] sm:text-[17px] text-[#52525B] dark:text-stone-300 leading-[1.75] max-w-[66ch]">
                  {featuredEssay.excerpt || featuredEssay.description}
                </p>
                <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex flex-wrap gap-2">
                    {(featuredEssay.tags || []).map((tag) => (
                      <span
                        key={tag}
                        className="px-3 py-1 rounded-full text-[12px] font-medium bg-[#F4F7EE] dark:bg-lime-950/40 text-[#3F6212] dark:text-lime-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <Link
                    to={`/writer/blog/${featuredEssay.slug}`}
                    className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[#18181B] dark:text-white hover:text-[#3F6212] dark:hover:text-lime-400"
                  >
                    <span>Read essay</span>
                    <ArrowRight className="w-4 h-4" strokeWidth={2} aria-hidden="true" />
                  </Link>
                </div>
              </article>

              {/* Archive */}
              {archiveEssays.length > 0 && (
                <div className="divide-y divide-[#E7E5DE] dark:divide-white/10 border-t border-b border-[#E7E5DE] dark:border-white/10">
                  {archiveEssays.map((essay) => (
                    <article key={essay.slug || essay._id} className="py-7 grid grid-cols-1 md:grid-cols-12 gap-3 md:gap-8">
                      <div className="md:col-span-3 text-[13px] text-[#52525B] dark:text-stone-400 pt-1">
                        {formatDate(essay.date || essay.createdAt)}
                        {essay.readTime ? ` · ${essay.readTime}` : ''}
                      </div>
                      <div className="md:col-span-9">
                        <h3 className="heading-card">
                          <Link
                            to={`/writer/blog/${essay.slug}`}
                            className="hover:text-[#3F6212] dark:hover:text-lime-400 transition-colors"
                          >
                            {essay.title}
                          </Link>
                        </h3>
                        <p className="mt-2 text-[15px] text-[#52525B] dark:text-stone-300 leading-[1.7] max-w-[64ch]">
                          {essay.excerpt || essay.description}
                        </p>
                        <div className="mt-3 flex flex-wrap items-center gap-4 text-[13px]">
                          {(essay.tags || []).map((tag) => (
                            <span key={tag} className="text-[#71717A] dark:text-stone-400">{tag}</span>
                          ))}
                          <Link
                            to={`/writer/blog/${essay.slug}`}
                            className="inline-flex items-center gap-1 font-medium text-[#3F6212] dark:text-lime-400 ml-auto"
                          >
                            <span>Read</span>
                            <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                          </Link>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              )}
            </>
          )}
        </section>

        {/* Notes from the desk */}
        {gallery.length > 0 && (
          <section id="scraps" className="scroll-mt-24 pt-12 border-t border-[#E7E5DE] dark:border-white/10">
            <h2 className="heading-section mb-8">From the desk.</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {gallery.slice(0, 4).map((scrap, idx) => (
                <figure
                  key={scrap.id || scrap.title}
                  className="rounded-2xl border border-[#E7E5DE] dark:border-white/12 bg-white dark:bg-[#1B1D19] overflow-hidden"
                >
                  <div className="aspect-[16/10] overflow-hidden bg-[#ECEAE2] dark:bg-[#232622]">
                    <img
                      src={localDeskImages[idx % localDeskImages.length]}
                      alt={scrap.title}
                      loading="eager"
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <figcaption className="p-6">
                    <p className="text-[12px] font-medium text-[#3F6212] dark:text-lime-400">
                      {scrap.date || 'Notebook'}
                    </p>
                    <h3 className="heading-card mt-1">{scrap.title}</h3>
                    <p className="text-[14px] text-[#52525B] dark:text-stone-300 mt-1.5 leading-relaxed">
                      {scrap.caption}
                    </p>
                  </figcaption>
                </figure>
              ))}
            </div>
          </section>
        )}

        {/* About */}
        <section id="about" className="scroll-mt-24 pt-12 border-t border-[#E7E5DE] dark:border-white/10">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
            <div className="md:col-span-6">
              <h2 className="heading-section mb-4">Why I write.</h2>
              <p className="text-[16px] text-[#52525B] dark:text-stone-300 leading-[1.78] max-w-[54ch]">
                {persona?.about}
              </p>
            </div>
            <div className="md:col-span-6 space-y-6">
              {skills.map((group) => (
                <div key={group.category} className="rounded-2xl border border-[#E7E5DE] dark:border-white/12 bg-white dark:bg-[#1B1D19] p-6">
                  <h3 className="font-heading text-[15px] font-semibold mb-3">{group.category}</h3>
                  <ul className="space-y-2.5 text-[14px]">
                    {(group.items || []).map((item) => (
                      <li key={item.name} className="flex justify-between gap-3 border-b last:border-0 border-[#E7E5DE] dark:border-white/10 pb-2 last:pb-0">
                        <span className="font-medium">{item.name}</span>
                        <span className="text-[#52525B] dark:text-stone-400 text-right">{item.level}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Correspondence Footer */}
        <footer id="contact" className="scroll-mt-24 pt-12 border-t border-[#E7E5DE] dark:border-white/10">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
            <div>
              <h2 className="heading-section">Send a note.</h2>
              <div className="mt-4 flex flex-wrap items-center gap-3">
                <a
                  href={`mailto:${IDENTITY.email}`}
                  className="inline-flex items-center gap-2 min-h-[44px] px-5 rounded-xl bg-[#3F6212] hover:bg-[#365314] text-white text-[14px] font-medium transition-colors"
                >
                  <Mail className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>{IDENTITY.email}</span>
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-xl border border-[#E0DDD4] dark:border-white/20 bg-white dark:bg-[#1B1D19] text-[14px] font-medium"
                >
                  {copiedEmail ? <Check className="w-4 h-4" strokeWidth={2} /> : <Copy className="w-4 h-4" strokeWidth={1.75} />}
                  <span>{copiedEmail ? 'Copied' : 'Copy email'}</span>
                </button>
              </div>
            </div>

            <div className="flex flex-wrap gap-5 text-[14px] text-[#52525B] dark:text-stone-300">
              <Link to="/" className="hover:text-[#18181B] dark:hover:text-white">Home</Link>
              <Link to="/developer/blog" className="hover:text-[#18181B] dark:hover:text-white">Tech Blog</Link>
              <Link to="/philosopher" className="hover:text-[#18181B] dark:hover:text-white">Deep Thinker</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default WriterHome;
