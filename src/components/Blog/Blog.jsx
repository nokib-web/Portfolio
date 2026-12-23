import { useState, useEffect, useMemo } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Search } from 'lucide-react';
import Pagination from '../Common/Pagination';
import Footer from '../Footer';
import { appConfig } from '../../config';
import { getAllPosts } from '../../lib/posts';

const CATEGORIES = ['All', 'Development', 'Bangla', 'Dailylife', 'Religion'];

export default function Blog() {
  const [allPosts, setAllPosts] = useState(() => getAllPosts());
  const [active, setActive] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [currentPage, setCurrentPage] = useState(1);
  const postsPerPage = 9;

  useEffect(() => {
    const controller = new AbortController();
    fetch(`${appConfig.apiBaseUrl}/api/blogs?personaId=developer`, { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error('API unavailable'))))
      .then((data) => {
        if (Array.isArray(data) && data.length > 0) {
          const bySlug = new Map();
          for (const p of data) {
            if (p.slug) bySlug.set(p.slug, p);
          }
          for (const local of getAllPosts()) {
            if (!bySlug.has(local.slug)) bySlug.set(local.slug, local);
          }
          setAllPosts(
            [...bySlug.values()].sort(
              (a, b) => new Date(b.date || b.createdAt || 0) - new Date(a.date || a.createdAt || 0)
            )
          );
        }
      })
      .catch(() => {});

    return () => controller.abort();
  }, []);

  const filtered = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return allPosts.filter((p) => {
      const matchesCat =
        active === 'All' || (p.tags || []).some((t) => t.toLowerCase() === active.toLowerCase());
      const desc = (p.excerpt || p.description || '').toLowerCase();
      return matchesCat && (!q || (p.title || '').toLowerCase().includes(q) || desc.includes(q));
    });
  }, [allPosts, active, searchQuery]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / postsPerPage));
  const safePage = Math.min(currentPage, totalPages);
  const paginatedPosts = filtered.slice((safePage - 1) * postsPerPage, safePage * postsPerPage);

  return (
    <div className="site-container py-12 sm:py-16">
      <header className="max-w-2xl mb-10">
        <p className="text-[14px] font-medium text-[var(--accent)] mb-2">Writing</p>
        <h1 className="heading-hero text-[var(--text)]">Technical notes &amp; essays.</h1>
        <p className="mt-4 text-[16px] sm:text-[17px] text-[var(--text-secondary)] leading-[1.7]">
          Practical guides on React, Next.js, JavaScript, Node.js, databases, and occasional
          reflections — in English and Bangla.
        </p>
      </header>

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-8 mb-8 border-b border-[var(--border)]">
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => (
            <button
              key={cat}
              type="button"
              onClick={() => { setActive(cat); setCurrentPage(1); }}
              className={`min-h-[38px] px-4 rounded-full text-[13px] font-medium border transition-colors ${
                active === cat
                  ? 'bg-[var(--text)] text-[var(--bg)] border-[var(--text)]'
                  : 'bg-[var(--surface)] text-[var(--text-secondary)] border-[var(--border)] hover:text-[var(--text)]'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-72">
          <Search className="w-4 h-4 text-[var(--text-secondary)] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" strokeWidth={1.75} aria-hidden="true" />
          <label htmlFor="blog-search" className="sr-only">Search articles</label>
          <input
            id="blog-search"
            type="search"
            value={searchQuery}
            onChange={(e) => { setSearchQuery(e.target.value); setCurrentPage(1); }}
            placeholder="Search articles..."
            className="w-full min-h-[42px] pl-10 pr-3.5 rounded-xl text-[14px] border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] focus:border-[var(--accent)] focus:outline-none"
          />
        </div>
      </div>

      {paginatedPosts.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-dashed border-[var(--border)]">
          <p className="text-[14px] text-[var(--text-secondary)]">No articles match your filter.</p>
          <button
            type="button"
            onClick={() => { setActive('All'); setSearchQuery(''); }}
            className="mt-3 text-[14px] font-medium text-[var(--accent)] underline underline-offset-4"
          >
            Reset filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {paginatedPosts.map((post) => {
            const readMin = String(post.readTime || '5').replace(/[^0-9]/g, '') || '5';
            const dateStr = post.date || (post.createdAt ? String(post.createdAt).slice(0, 10) : '');
            const isBangla = (post.tags || []).some((t) => t.toLowerCase() === 'bangla');

            return (
              <Link
                key={post.slug}
                to={`/developer/blog/${post.slug}`}
                className="group flex flex-col rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 hover:border-[var(--text-secondary)]/45 hover:shadow-soft transition-all"
              >
                <p className="text-[13px] text-[var(--text-secondary)]">
                  {dateStr || 'Article'} · {readMin} min read
                </p>

                <h2
                  className={`mt-2.5 text-[19px] font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors leading-snug line-clamp-2 ${
                    isBangla ? 'font-bn' : 'font-heading'
                  }`}
                >
                  {post.title}
                </h2>

                <p className={`mt-2 text-[14px] text-[var(--text-secondary)] leading-[1.65] line-clamp-3 ${isBangla ? 'font-bn' : ''}`}>
                  {post.excerpt || post.description || ''}
                </p>

                <div className="mt-auto pt-5 flex items-center justify-between gap-2 border-t border-[var(--border)]/80">
                  <div className="flex flex-wrap gap-1.5">
                    {(post.tags || []).slice(0, 2).map((tag) => (
                      <span key={tag} className="text-[12px] text-[var(--text-secondary)]">{tag}</span>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 text-[13px] font-medium text-[var(--accent)]">
                    <span>Read</span>
                    <ArrowRight className="w-3.5 h-3.5" strokeWidth={2} aria-hidden="true" />
                  </span>
                </div>
              </Link>
            );
          })}
        </div>
      )}

      {totalPages > 1 && (
        <div className="mt-10">
          <Pagination
            currentPage={safePage}
            totalPages={totalPages}
            onPageChange={(page) => { setCurrentPage(page); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
          />
        </div>
      )}

      <div className="mt-16">
        <Footer />
      </div>
    </div>
  );
}
