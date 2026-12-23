import React, { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { appConfig } from '../config';
import { IDENTITY } from '../data/siteContent';

const CelestialMark = () => (
  <svg viewBox="0 0 180 180" className="w-40 h-40 text-indigo-300/45" fill="none" aria-hidden="true">
    <circle cx="90" cy="90" r="76" stroke="currentColor" strokeWidth="0.75" strokeDasharray="3 4" />
    <circle cx="90" cy="90" r="52" stroke="currentColor" strokeWidth="0.75" />
    <ellipse cx="90" cy="90" rx="76" ry="26" stroke="currentColor" strokeWidth="0.75" />
    <circle cx="90" cy="90" r="4" fill="currentColor" />
    <circle cx="144" cy="56" r="2.2" fill="currentColor" />
    <circle cx="40" cy="120" r="1.8" fill="currentColor" />
  </svg>
);

const shortTabLabel = (title, num) => {
  const first = String(title || '').split('&')[0].trim();
  const clean = first.replace('Islamic History', 'History').replace('Human Psychology', 'Psychology').replace('Civilizational Economics', 'Economics').replace('Living Ecosystems', 'Ecosystems');
  return `${num} · ${clean}`;
};

const PhilosopherHome = ({ persona }) => {
  const [data, setData] = useState(persona || {});
  const [activeChapterId, setActiveChapterId] = useState(persona?.chapters?.[0]?.id || 'cosmology');

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${appConfig.apiBaseUrl}/api/personas`, { signal: controller.signal })
      .then((res) => res.json())
      .then((list) => {
        if (Array.isArray(list)) {
          const found = list.find((p) => p.personaId === 'philosopher' || p.id === 'philosopher');
          if (found) setData((prev) => ({ ...prev, ...found }));
        }
      })
      .catch(() => {});
    return () => controller.abort();
  }, []);

  const chapters = Array.isArray(data.chapters) ? data.chapters : [];
  const activeChapter = chapters.find((c) => c.id === activeChapterId) || chapters[0] || null;

  return (
    <div className="min-h-screen bg-[#0F1117] text-[#F5F5F5]">
      <div className="site-container py-12 sm:py-16 lg:py-20 space-y-16 sm:space-y-24">
        {/* Hero */}
        <section id="overview" className="scroll-mt-24 grid grid-cols-1 md:grid-cols-12 gap-10 items-center">
          <div className="md:col-span-8">
            <p className="text-[14px] font-medium text-indigo-300 mb-2">
              Deep Thinker · Philosophy &amp; Inquiry
            </p>
            <h1 className="heading-hero text-white">Questions worth exploring.</h1>
            <p className="mt-5 text-[16px] sm:text-[17px] text-[#C4C6CE] leading-[1.75] max-w-[60ch]">
              {data.about}
            </p>
            <p className="mt-4 text-[13px] text-[#9CA3AF] leading-relaxed max-w-[60ch]">
              Note: This journal brings together personal reflection, Quranic contemplation
              (Tadabbur), classical philosophy, and scientific inquiry. Personal reflections are
              distinguished from established scientific consensus.
            </p>

            {data.epigraph?.quote && (
              <blockquote className="mt-8 pl-5 border-l-2 border-indigo-400/70 max-w-2xl">
                <p className="text-[16px] text-[#F5F5F5] leading-relaxed font-medium">
                  &ldquo;{data.epigraph.quote}&rdquo;
                </p>
                {data.epigraph.attribution && (
                  <footer className="mt-1.5 text-[13px] text-indigo-300">
                    {data.epigraph.attribution}
                  </footer>
                )}
              </blockquote>
            )}
          </div>

          <div className="md:col-span-4 flex justify-start md:justify-end">
            <CelestialMark />
          </div>
        </section>

        {/* Realms */}
        <section id="realms" className="scroll-mt-24 pt-12 border-t border-white/10">
          <div className="max-w-2xl mb-8">
            <h2 className="heading-section text-white">Realms of inquiry.</h2>
            <p className="mt-2 text-[16px] text-[#A1A1AA]">
              Five interconnected areas of reading, reflection, and synthesis.
            </p>
          </div>

          {/* Single-row balanced segmented tabs */}
          <div className="flex flex-wrap gap-2 mb-8" role="tablist" aria-label="Realms of inquiry">
            {chapters.map((chapter) => {
              const isSelected = activeChapter?.id === chapter.id;
              return (
                <button
                  key={chapter.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setActiveChapterId(chapter.id)}
                  className={`min-h-[40px] px-4 rounded-full text-[13px] font-medium border transition-colors ${
                    isSelected
                      ? 'bg-indigo-500 text-white border-indigo-500'
                      : 'bg-white/[0.03] border-white/12 text-[#D1D5DB] hover:border-indigo-400/50 hover:text-white'
                  }`}
                >
                  {shortTabLabel(chapter.title, chapter.chapterNum)}
                </button>
              );
            })}
          </div>

          {activeChapter && (
            <article className="rounded-2xl border border-white/12 bg-[#161922] p-7 sm:p-10 space-y-7">
              <div className="pb-5 border-b border-white/10">
                <p className="text-[13px] font-medium text-indigo-300">
                  Chapter {activeChapter.chapterNum} · {activeChapter.arabic}
                </p>
                <h3 className="font-heading text-[24px] sm:text-[30px] font-semibold text-white mt-1 tracking-[-0.02em]">
                  {activeChapter.title}
                </h3>
                <p className="text-[14px] text-[#A1A1AA] mt-1">{activeChapter.tagline}</p>
              </div>

              {activeChapter.verse && (
                <blockquote className="pl-5 border-l-2 border-indigo-400/60 text-[16px] text-[#E5E7EB] leading-relaxed">
                  {activeChapter.verse}
                </blockquote>
              )}

              <p className="text-[16px] text-[#C4C6CE] leading-[1.78] max-w-[68ch]">
                {activeChapter.summary}
              </p>

              {Array.isArray(activeChapter.points) && (
                <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                  {activeChapter.points.map((pt) => (
                    <div key={pt.title} className="rounded-xl border border-white/10 bg-white/[0.02] p-5">
                      <h4 className="font-heading text-[16px] font-semibold text-white">
                        {pt.title}
                      </h4>
                      <p className="text-[14px] text-[#A1A1AA] mt-2 leading-relaxed">{pt.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {activeChapter.contemplation && (
                <div className="pt-5 border-t border-white/10">
                  <p className="text-[13px] font-medium text-indigo-300 mb-1.5">
                    Question for reflection
                  </p>
                  <p className="font-heading text-[19px] font-medium text-white leading-snug">
                    {activeChapter.contemplation}
                  </p>
                </div>
              )}
            </article>
          )}
        </section>

        {/* Epilogue */}
        <footer id="epilogue" className="scroll-mt-24 pt-12 border-t border-white/10">
          {data.quote?.text && (
            <blockquote className="max-w-2xl mb-10">
              <p className="font-heading text-[20px] sm:text-[24px] font-medium text-[#F5F5F5] leading-snug">
                &ldquo;{data.quote.text}&rdquo;
              </p>
              {data.quote.attribution && (
                <footer className="mt-2 text-[14px] text-indigo-300">
                  {data.quote.attribution}
                </footer>
              )}
            </blockquote>
          )}

          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 text-[14px] text-[#A1A1AA]">
            <a href={`mailto:${IDENTITY.email}`} className="text-indigo-300 hover:text-indigo-200 underline underline-offset-4">
              {IDENTITY.email}
            </a>
            <div className="flex flex-wrap gap-5">
              <Link to="/" className="hover:text-white transition-colors">Home</Link>
              <Link to="/developer" className="hover:text-white transition-colors">Developer</Link>
              <Link to="/writer" className="hover:text-white transition-colors">Writer</Link>
              <Link to="/friend" className="hover:text-white transition-colors">Friend</Link>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default PhilosopherHome;
