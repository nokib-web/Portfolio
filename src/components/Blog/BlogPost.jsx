import { useEffect, useState, useCallback, useMemo } from 'react';
import { useParams, useLocation, Link } from 'react-router-dom';
import ReactMarkdown from 'react-markdown';
import remarkGfm from 'remark-gfm';
import rehypeRaw from 'rehype-raw';
import { ArrowLeft, ArrowRight, Check, Link2 } from 'lucide-react';
import Subscribe from './Subscribe';
import { appConfig } from '../../config';
import { getPersonaById } from '../../data/personasData';
import { getAllPosts, getPostComponent, getPostMeta } from '../../lib/posts';
import { getPageSeo, site } from '../../lib/siteSeo';
import { getSiteOrigin, updateDocumentSeo } from '../../lib/documentSeo';

function ShareButtons({ title, url }) {
  const [copied, setCopied] = useState(false);

  const copyLink = useCallback(() => {
    navigator.clipboard?.writeText(url).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  }, [url]);

  const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`;
  const linkedInUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`;

  return (
    <div className="flex items-center gap-2">
      <a
        href={twitterUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center min-h-[36px] px-3 rounded-lg text-[13px] font-medium border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-secondary)]/50 transition-colors"
      >
        X
      </a>
      <a
        href={linkedInUrl}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex items-center justify-center min-h-[36px] px-3 rounded-lg text-[13px] font-medium border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--text-secondary)]/50 transition-colors"
      >
        LinkedIn
      </a>
      <button
        type="button"
        onClick={copyLink}
        className="inline-flex items-center justify-center gap-1.5 min-h-[36px] px-3 rounded-lg text-[13px] font-medium border border-[var(--border)] bg-[var(--surface)] hover:border-[var(--accent)] transition-colors"
      >
        {copied ? <Check className="w-3.5 h-3.5" /> : <Link2 className="w-3.5 h-3.5" />}
        <span>{copied ? 'Copied' : 'Copy'}</span>
      </button>
    </div>
  );
}

export default function BlogPost() {
  const { slug } = useParams();
  const location = useLocation();
  const personaId = location.pathname.split('/').filter(Boolean)[0] || 'developer';
  const isDeveloper = personaId === 'developer';
  const backUrl = isDeveloper ? '/developer/blog' : `/${personaId}`;

  const [state, setState] = useState({ slug: null, post: null, MdxComponent: null, error: false });
  const [readProgress, setReadProgress] = useState(0);

  const loading = state.slug !== slug;
  const post = loading ? null : state.post;
  const MdxComponent = loading ? null : state.MdxComponent;
  const error = loading ? false : state.error;

  const allLocalPosts = useMemo(() => getAllPosts(), []);
  const { prevPost, nextPost } = useMemo(() => {
    const idx = allLocalPosts.findIndex((p) => p.slug === slug);
    if (idx === -1) return { prevPost: null, nextPost: null };
    return { prevPost: allLocalPosts[idx + 1] || null, nextPost: allLocalPosts[idx - 1] || null };
  }, [allLocalPosts, slug]);

  const postUrl = typeof window !== 'undefined' ? window.location.href : `${site.defaultOrigin}${location.pathname}`;

  useEffect(() => {
    if (loading || !post?.title) return;
    const origin = getSiteOrigin();
    const pathname = location.pathname.replace(/\/+$/, '');
    const description = post.description || post.excerpt || `Read ${post.title} by ${site.name}.`;
    const canonical = new URL(pathname, origin).href;
    const datePublished = post.date || (post.createdAt ? String(post.createdAt).slice(0, 10) : undefined);

    updateDocumentSeo({
      ...getPageSeo(pathname, origin),
      title: `${post.title} | ${site.name}`,
      description,
      url: canonical,
      type: 'article',
      articleSchema: {
        '@context': 'https://schema.org',
        '@type': 'BlogPosting',
        headline: post.title,
        description,
        url: canonical,
        mainEntityOfPage: canonical,
        ...(datePublished ? { datePublished } : {}),
        author: { '@type': 'Person', '@id': `${origin}/#person`, name: site.name, url: `${origin}/` },
        publisher: { '@type': 'Person', '@id': `${origin}/#person`, name: site.name },
      },
    });
  }, [loading, location.pathname, post]);

  useEffect(() => {
    const onScroll = () => {
      const el = document.documentElement;
      const total = el.scrollHeight - window.innerHeight;
      setReadProgress(total > 0 ? Math.min(100, (window.scrollY / total) * 100) : 0);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    let active = true;
    window.scrollTo(0, 0);

    async function load() {
      try {
        const res = await fetch(`${appConfig.apiBaseUrl}/api/blogs/${slug}`);
        if (res.ok) {
          const data = await res.json();
          if (active && data?.title) {
            setState({ slug, post: data, MdxComponent: null, error: false });
            return;
          }
        }
      } catch {
        // Fallback to local MDX or persona essay
      }

      const localMeta = getPostMeta(slug);
      if (localMeta) {
        const comp = await getPostComponent(slug);
        if (active && comp) {
          setState({ slug, post: { ...localMeta, createdAt: localMeta.date }, MdxComponent: comp, error: false });
          return;
        }
      }

      const currentPersona = getPersonaById(personaId);
      const localEssay = currentPersona?.essays?.find((e) => e.slug === slug);
      if (active && localEssay) {
        setState({
          slug,
          post: {
            ...localEssay,
            content: localEssay.content || localEssay.excerpt || '',
            createdAt: localEssay.date || localEssay.createdAt,
            readTime: String(localEssay.readTime || '6').replace(/[^0-9]/g, '') || '6',
          },
          MdxComponent: null,
          error: false,
        });
        return;
      }

      if (active) setState({ slug, post: null, MdxComponent: null, error: true });
    }

    load();
    return () => { active = false; };
  }, [slug, personaId]);

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center px-6" role="status">
        <p className="text-[14px] text-[var(--text-secondary)]">Loading article…</p>
      </div>
    );
  }

  if (error || !post) {
    return (
      <div className="min-h-[60vh] flex flex-col items-center justify-center px-6 text-center gap-4">
        <h1 className="heading-section">Article not found.</h1>
        <p className="text-[15px] text-[var(--text-secondary)] max-w-md">
          This article could not be located.
        </p>
        <Link to={backUrl} className="inline-flex items-center min-h-[44px] px-6 rounded-xl bg-[var(--accent)] text-white text-[14px] font-medium">
          Back to archive
        </Link>
      </div>
    );
  }

  const isBangla = (post.tags || []).some((t) => t.toLowerCase() === 'bangla');
  const dateDisplay = post.date || (post.createdAt ? new Date(post.createdAt).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) : '');
  const readMin = String(post.readTime || '5').replace(/[^0-9]/g, '') || '5';

  return (
    <div className="min-h-screen">
      <div
        className="fixed top-16 left-0 z-40 h-[2px] bg-[var(--accent)] transition-all duration-150"
        style={{ width: `${readProgress}%` }}
        role="progressbar"
        aria-valuenow={Math.round(readProgress)}
        aria-valuemin={0}
        aria-valuemax={100}
        aria-label="Reading progress"
      />

      <article className="max-w-[740px] mx-auto px-5 sm:px-8 py-12 sm:py-16">
        <Link
          to={backUrl}
          className="inline-flex items-center gap-1.5 text-[14px] font-medium text-[var(--text-secondary)] hover:text-[var(--text)] transition-colors mb-8"
        >
          <ArrowLeft className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
          <span>{isDeveloper ? 'All articles' : 'Back to essays'}</span>
        </Link>

        {Array.isArray(post.tags) && post.tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-4">
            {post.tags.map((tag) => (
              <span key={tag} className="px-2.5 py-0.5 rounded-full text-[12px] font-medium bg-[var(--accent)]/10 text-[var(--accent)]">
                {tag}
              </span>
            ))}
          </div>
        )}

        <h1
          className={`text-[clamp(1.75rem,1.35rem+1.6vw,2.625rem)] font-semibold tracking-[-0.025em] text-[var(--text)] ${
            isBangla ? 'font-bn leading-[1.38]' : 'font-heading leading-[1.16]'
          }`}
        >
          {post.title}
        </h1>

        {(post.description || post.excerpt) && (
          <p className={`mt-4 text-[17px] sm:text-[18px] text-[var(--text-secondary)] leading-[1.65] ${isBangla ? 'font-bn leading-[1.85]' : ''}`}>
            {post.description || post.excerpt}
          </p>
        )}

        <div className="mt-6 pb-6 border-b border-[var(--border)] flex flex-wrap items-center justify-between gap-4">
          <p className="text-[13px] text-[var(--text-secondary)]">
            {site.name}{dateDisplay ? ` · ${dateDisplay}` : ''} · {readMin} min read
          </p>
          <ShareButtons title={post.title} url={postUrl} />
        </div>

        <div className={`article-body mt-10 ${isBangla ? 'bn-content' : ''}`}>
          {MdxComponent ? (
            <MdxComponent />
          ) : (
            <ReactMarkdown remarkPlugins={[remarkGfm]} rehypePlugins={[rehypeRaw]}>
              {post.content || ''}
            </ReactMarkdown>
          )}
        </div>

        {(prevPost || nextPost) && isDeveloper && (
          <nav aria-label="Article navigation" className="mt-14 pt-8 border-t border-[var(--border)] grid grid-cols-1 sm:grid-cols-2 gap-4">
            {prevPost ? (
              <Link to={`/developer/blog/${prevPost.slug}`} className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--accent)]/50 transition-colors">
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--text-secondary)]">
                  <ArrowLeft className="w-3.5 h-3.5" /> Previous
                </span>
                <p className="font-heading text-[16px] font-semibold mt-1 group-hover:text-[var(--accent)]">{prevPost.title}</p>
              </Link>
            ) : <div />}

            {nextPost ? (
              <Link to={`/developer/blog/${nextPost.slug}`} className="group rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5 hover:border-[var(--accent)]/50 transition-colors sm:text-right">
                <span className="inline-flex items-center gap-1 text-[12px] font-medium text-[var(--text-secondary)]">
                  Next <ArrowRight className="w-3.5 h-3.5" />
                </span>
                <p className="font-heading text-[16px] font-semibold mt-1 group-hover:text-[var(--accent)]">{nextPost.title}</p>
              </Link>
            ) : <div />}
          </nav>
        )}

        <Subscribe />
      </article>
    </div>
  );
}
