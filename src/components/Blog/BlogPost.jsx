import { useEffect, useState, useCallback } from 'react'
import { useParams, useLocation, Link } from 'react-router-dom'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'
import rehypeRaw from 'rehype-raw'
import Magnetic from '../Common/Magnetic'
import Subscribe from './Subscribe'
import BlogSidebar from './BlogSidebar'
import { appConfig } from '../../config'
import { getPersonaById } from '../../data/personasData'
import { getPageSeo, site } from '../../lib/siteSeo'
import { getSiteOrigin, updateDocumentSeo } from '../../lib/documentSeo'

/* ── Table of Contents ────────────────────────────────────────── */
function TOC({ headings, activeId }) {
    if (!headings || headings.length === 0) return null;

    return (
        <nav className=" fixed top-24 max-h-[calc(100vh-160px)] overflow-y-auto hidden lg:block w-52 shrink-0 pl-4 scrollbar-hide">
            <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-6 flex items-center gap-2">
                <span className="w-4 h-px bg-slate-300 dark:bg-slate-700"></span>
                In this post
            </p>
            <ul className="space-y-4">
                {headings.map((h, i) => (
                    <li
                        key={i}
                        style={{ paddingLeft: `${(h.level - 2) * 1}rem` }}
                        className="transition-all duration-300"
                    >
                        <a
                            href={`#${h.id}`}
                            className={`block text-[11px] font-bold leading-relaxed transition-all duration-300 hover:text-primary-500 hover:translate-x-1 relative ${activeId === h.id
                                ? 'text-primary-600 dark:text-primary-400 translate-x-1'
                                : 'text-slate-500 dark:text-slate-400'
                                }`}
                            onClick={(e) => {
                                e.preventDefault();
                                document.getElementById(h.id)?.scrollIntoView({ behavior: 'smooth' });
                            }}
                        >
                            {activeId === h.id && (
                                <span className="absolute -left-[41px] top-1/2 -translate-y-1/2 w-1.5 h-1.5 bg-primary-500 rounded-full shadow-[0_0_10px_rgba(99,102,241,0.5)] animate-pulse"></span>
                            )}
                            {h.text}
                        </a>
                    </li>
                ))}
            </ul>
        </nav>
    );
}

/* ── Share helpers ──────────────────────────────────────────────────── */
function ShareButtons({ title, url }) {
    const [copied, setCopied] = useState(false)

    const copyLink = useCallback(() => {
        navigator.clipboard.writeText(url).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 2000)
        })
    }, [url])

    const twitterUrl = `https://twitter.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(url)}`
    const linkedInUrl = `https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(url)}&title=${encodeURIComponent(title)}`

    return (
        <div className="flex items-center gap-2">
            <span className="text-[9px] font-black uppercase tracking-[0.2em] text-slate-400 mr-1 hidden sm:inline">Share</span>

            {/* Twitter / X */}
            <a
                href={twitterUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-[#000] hover:border-[#000] dark:hover:bg-white dark:hover:border-white transition-all"
                title="Share on X (Twitter)"
            >
                <svg className="w-3.5 h-3.5 fill-slate-600 dark:fill-slate-300 group-hover:fill-white dark:group-hover:fill-black transition-colors" viewBox="0 0 24 24">
                    <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-4.714-6.231-5.401 6.231H2.746l7.73-8.835L1.254 2.25H8.08l4.254 5.622L18.244 2.25zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
            </a>

            {/* LinkedIn */}
            <a
                href={linkedInUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group w-9 h-9 rounded-xl bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 flex items-center justify-center hover:bg-[#0077b5] hover:border-[#0077b5] transition-all"
                title="Share on LinkedIn"
            >
                <svg className="w-3.5 h-3.5 fill-slate-600 dark:fill-slate-300 group-hover:fill-white transition-colors" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 0 1-2.063-2.065 2.064 2.064 0 1 1 2.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                </svg>
            </a>

            {/* Copy Link */}
            <button
                onClick={copyLink}
                className={`group w-9 h-9 rounded-xl border flex items-center justify-center transition-all ${copied
                    ? 'bg-green-500 border-green-500'
                    : 'bg-slate-100 dark:bg-white/5 border-slate-200 dark:border-white/10 hover:bg-primary-600 hover:border-primary-500'
                    }`}
                title={copied ? 'Copied!' : 'Copy link'}
            >
                <span className={`material-icons-outlined text-sm transition-colors ${copied ? 'text-white' : 'text-slate-600 dark:text-slate-300 group-hover:text-white'
                    }`}>
                    {copied ? 'check' : 'link'}
                </span>
            </button>
        </div>
    )
}

/* ── Progress Circle ────────────────────────────────────────── */
function ProgressCircle({ progress }) {
    const radius = 24;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
        <div className="relative w-14 h-14 flex items-center justify-center">
            <svg className="w-14 h-14 -rotate-90">
                <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    className="text-slate-100 dark:text-white/5"
                />
                <circle
                    cx="28"
                    cy="28"
                    r={radius}
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeDasharray={circumference}
                    strokeDashoffset={offset}
                    strokeLinecap="round"
                    className="text-primary-500 transition-all duration-150"
                />
            </svg>
            <span className="absolute text-[10px] font-black text-slate-900 dark:text-white">
                {Math.round(progress)}%
            </span>
        </div>
    );
}



/* ── Main BlogPost component ────────────────────────────────────────── */
export default function BlogPost() {
    const { slug } = useParams()
    const location = useLocation()

    // Derive personaId from the URL path (e.g. /writer/blog/slug → 'writer')
    const personaId = location.pathname.split('/').filter(Boolean)[0] || 'developer'
    const isDeveloper = personaId === 'developer'

    // Back URL: developer → /developer/blog, others → /${personaId} homepage
    const backUrl = isDeveloper ? '/developer/blog' : `/${personaId}`

    const [post, setPost] = useState(null)
    const [loading, setLoading] = useState(true)
    const [error, setError] = useState(false)
    const [readProgress, setReadProgress] = useState(0)
    const [headings, setHeadings] = useState([])
    const [activeId, setActiveId] = useState('')
    const [isSidebarOpen, setIsSidebarOpen] = useState(false)

    const postUrl = typeof window !== 'undefined' ? window.location.href : ''

    useEffect(() => {
        if (loading || !post?.title || post.slug !== slug) return
        const origin = getSiteOrigin()
        const pathname = location.pathname.replace(/\/+$/, '')
        updateDocumentSeo({
            ...getPageSeo(pathname, origin),
            title: `${post.title} | ${site.name}`,
            description: post.description || post.excerpt || `Read ${post.title} by ${site.name}.`,
            url: new URL(pathname, origin).href,
            type: 'article',
        })
    }, [loading, location.pathname, post, slug])

    /* Read progress bar & Heading Tracker */
    useEffect(() => {
        const onScroll = () => {
            const el = document.documentElement
            const scrolled = window.scrollY
            const total = el.scrollHeight - window.innerHeight
            setReadProgress(total > 0 ? (scrolled / total) * 100 : 0)

            // Update active heading
            const hElements = Array.from(document.querySelectorAll('.article-body h2, .article-body h3'))
            for (const h of hElements.reverse()) {
                if (h.offsetTop - 150 <= scrolled) {
                    setActiveId(h.id)
                    break
                }
            }
        }
        window.addEventListener('scroll', onScroll, { passive: true })
        // Initial call
        onScroll()
        return () => window.removeEventListener('scroll', onScroll)
    }, [])

    useEffect(() => {
        if (!loading && post) {
            // Wait for content to sync to DOM
            setTimeout(() => {
                const hElements = Array.from(document.querySelectorAll('.article-body h1, .article-body h2, .article-body h3'))
                const items = hElements.map((h, index) => {
                    // Try to use existing ID or create one
                    const id = h.id || h.textContent.toLowerCase().replace(/[^\w\s-]/g, '').replace(/\s+/g, '-') + '-' + index
                    if (!h.id) h.id = id // Inject ID for linking
                    return {
                        id,
                        text: h.textContent,
                        level: parseInt(h.tagName[1])
                    }
                })
                setHeadings(items)
            }, 500)
        }
    }, [loading, post])

    useEffect(() => {
        window.scrollTo(0, 0)
        setLoading(true)
        setPost(null)
        setError(false)

        fetch(`${appConfig.apiBaseUrl}/api/blogs/${slug}`)
            .then(res => {
                if (!res.ok) throw new Error('Not found')
                return res.json()
            })
            .then(data => {
                setPost(data)
                setLoading(false)
            })
            .catch(() => {
                // Fallback to local persona essays if not found in database API
                const currentPersona = getPersonaById(personaId)
                const localEssay = currentPersona?.essays?.find(e => e.slug === slug)
                if (localEssay) {
                    setPost({
                        ...localEssay,
                        content: localEssay.content || localEssay.excerpt || '',
                        createdAt: localEssay.date || localEssay.createdAt,
                        readTime: String(localEssay.readTime || '6').replace(/[^0-9]/g, '') || '6'
                    })
                    setLoading(false)
                } else {
                    setError(true)
                    setLoading(false)
                }
            })
    }, [slug, personaId])

    if (loading) return (
        <div className="flex justify-center items-center min-h-[70vh]">
            <div className="flex flex-col items-center gap-6">
                <div className="relative w-24 h-24">
                    <div className="absolute inset-0 border-4 border-amber-500/20 rounded-full" />
                    <div className="absolute inset-0 border-4 border-t-amber-500 rounded-full animate-spin" />
                    <div className="text-neutral-500 font-typewriter text-sm animate-pulse mt-32 tracking-widest font-bold uppercase text-center w-full">
                        Loading Dispatch...
                    </div>
                </div>
            </div>
        </div>
    )

    if (error || !post) return (
        <div className="flex flex-col justify-center items-center min-h-[70vh] gap-6 px-4 text-center">
            <span className="font-typewriter text-5xl sm:text-6xl text-amber-800 font-bold">404</span>
            <div className="font-editorial italic font-bold text-3xl sm:text-4xl text-neutral-900 dark:text-neutral-100 tracking-tight">
                Essay Not Found.
            </div>
            <p className="font-body-serif text-neutral-600 dark:text-neutral-400 max-w-md text-base leading-relaxed">
                The manuscript or article you are looking for has not been published yet or has been archived.
            </p>
            <Link 
                to={backUrl} 
                className="px-8 py-3.5 bg-black text-[#C6F135] font-typewriter font-bold text-xs uppercase border-2 border-black shadow-[4px_4px_0px_#C6F135] hover:bg-[#D97706] hover:text-white transition-all cursor-pointer"
            >
                ← Return to Writer Archive
            </Link>
        </div>
    )

    const formattedDate = new Date(post.createdAt || new Date()).toLocaleDateString('en-US', {
        month: 'long', day: 'numeric', year: 'numeric'
    })

    const cleanTitle = typeof post.title === 'string' ? post.title.replace(/\s*&\s*/g, ' and ') : post.title

    return (
        <div className={`min-h-screen transition-colors duration-300 ${
            personaId === 'writer' ? 'bg-vintage-paper text-black dark:text-[#F3F4F6] font-body-serif' : ''
        }`}>

            {/* ── Reading Progress Bar ── */}
            <div
                className={`fixed top-16 left-0 z-50 h-[3px] transition-all duration-100 ${
                    personaId === 'writer'
                        ? 'bg-gradient-to-r from-amber-600 via-[#C6F135] to-amber-700'
                        : 'bg-gradient-to-r from-primary-500 to-purple-500'
                }`}
                style={{ width: `${readProgress}%` }}
            />

            {/* Developer sidebar — only shown on developer persona */}
            {isDeveloper && <BlogSidebar isOpen={isSidebarOpen} setIsOpen={setIsSidebarOpen} />}

            <div
                className={`w-8/12 max-w-[1200px] mx-auto px-4 sm:px-6 transition-all duration-500 ${
                    isDeveloper
                        ? (isSidebarOpen ? 'lg:pl-[18rem]' : 'lg:pl-[7rem]')
                        : 'pt-8'
                }`}
            >
                <div className="flex flex-col lg:flex-row lg:justify-center gap-0 lg:gap-0 relative">

                    {/* ── Left Content Column ── */}
                    <article className="w-full max-w-3xl pt-4 pb-16 mx-auto">
                        {/* Back Link */}
                        <div className="mb-8">
                            <Magnetic strength={0.2}>
                                <Link
                                    to={backUrl}
                                    className={`inline-flex items-center gap-2 group font-typewriter font-bold uppercase tracking-[0.15em] text-xs transition-all ${
                                        personaId === 'writer'
                                            ? 'bg-black text-[#C6F135] px-4 py-2 border border-black shadow-[2px_2px_0px_#C6F135] hover:bg-[#D97706] hover:text-white'
                                            : 'text-slate-400 hover:text-primary-600 dark:hover:text-primary-400'
                                    }`}
                                >
                                    <span>←</span>
                                    <span>{isDeveloper ? 'All Posts' : 'Back to Writer Archive'}</span>
                                </Link>
                            </Magnetic>
                        </div>

                        {/* Tags */}
                        <div className="flex gap-2.5 flex-wrap mb-5">
                            {post.tags?.map(tag => (
                                <span key={tag} className="px-3 py-1 bg-black text-[#C6F135] border-2 border-black font-typewriter text-[11px] font-bold uppercase tracking-wider shadow-[2px_2px_0px_#000]">
                                    #{tag}
                                </span>
                            ))}
                        </div>

                        {/* Title */}
                        <h1
                            className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 dark:text-white leading-[1.1] tracking-tight mb-5 font-editorial italic"
                        >
                            {cleanTitle}
                        </h1>

                        {/* Description / Excerpt */}
                        {post.description && (
                            <p
                                className="text-slate-500 dark:text-slate-400 text-lg md:text-xl leading-relaxed mb-7 font-medium border-l-4 border-primary-500/40 pl-5"
                                style={{ fontFamily: "'Inter', sans-serif" }}
                            >
                                {post.description || post.excerpt}
                            </p>
                        )}

                        {/* Meta Row */}
                        <div className="flex flex-wrap items-center justify-between gap-4 pb-8 border-b border-slate-100 dark:border-white/5">
                            <div className="flex items-center gap-5 text-slate-500 dark:text-slate-500 text-[11px] font-bold uppercase tracking-[0.15em]">
                                <div className="flex items-center gap-1.5">
                                    <span className="material-icons-outlined text-xs text-primary-500">calendar_today</span>
                                    {formattedDate}
                                </div>
                                <div className="flex items-center gap-1.5">
                                    <span className="material-icons-outlined text-xs text-primary-500">schedule</span>
                                    {post.readTime} min read
                                </div>
                            </div>
                            <ShareButtons title={post.title} url={postUrl} />
                        </div>

                        {/* Cover Image */}
                        {post.coverImage && (
                            <div className="my-6 rounded-[3rem] overflow-hidden border border-slate-100 dark:border-white/5 shadow-2xl bg-slate-50 dark:bg-slate-900/50 aspect-video">
                                <img
                                    src={post.coverImage}
                                    alt={post.title}
                                    className="w-full h-full object-cover"
                                    onError={(e) => {
                                        e.target.style.display = 'none';
                                        e.target.parentElement.classList.add('flex', 'items-center', 'justify-center');
                                        e.target.parentElement.innerHTML = '<span class="material-icons-outlined text-6xl text-slate-300">image_not_supported</span>';
                                    }}
                                />
                            </div>
                        )}

                        {/* Article Content */}
                        <div
                            className={`article-body mt-8 ${
                                post.tags?.some(t => t.toLowerCase() === 'bangla') ? 'bn-content' : ''
                            } prose prose-lg dark:prose-invert max-w-none
                            prose-headings:font-display prose-headings:tracking-tight prose-headings:text-slate-900 dark:prose-headings:text-white
                            prose-p:leading-[1.9] prose-p:text-slate-600 dark:prose-p:text-slate-300 prose-p:text-[1.05rem]
                            prose-a:text-primary-500 prose-a:no-underline hover:prose-a:underline
                            prose-strong:text-slate-800 dark:prose-strong:text-slate-100
                            prose-blockquote:border-l-primary-500 prose-blockquote:bg-slate-50 dark:prose-blockquote:bg-slate-900/40 prose-blockquote:rounded-r-xl prose-blockquote:py-1 prose-blockquote:pr-4
                            prose-code:text-primary-600 dark:prose-code:text-primary-400 prose-code:bg-slate-100 dark:prose-code:bg-slate-800/60 prose-code:rounded prose-code:px-1.5 prose-code:py-0.5 prose-code:text-sm prose-code:font-mono
                            prose-pre:bg-slate-900 dark:prose-pre:bg-slate-950 prose-pre:rounded-2xl prose-pre:border prose-pre:border-slate-800
                            prose-img:rounded-2xl prose-img:shadow-lg
                            prose-hr:border-slate-200 dark:prose-hr:border-slate-800
                            `}
                            style={{ fontFamily: "'Lora', 'Georgia', serif" }}
                        >
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                rehypePlugins={[rehypeRaw]}
                            >
                                {post.content}
                            </ReactMarkdown>
                        </div>

                        {/* Bottom Share Row */}
                        <div className="mt-10 pt-6 border-t border-slate-100 dark:border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
                            <div className="text-center sm:text-left">
                                <p className="text-[10px] font-black uppercase tracking-[0.25em] text-slate-400 mb-1">Written by</p>
                                <p className="text-sm font-bold text-slate-900 dark:text-white">Nazmul Hasan Nokib</p>
                            </div>
                            <div className="flex items-center gap-3">
                                <span className="text-[10px] font-black uppercase tracking-[0.2em] text-slate-400">Share this post</span>
                                <ShareButtons title={post.title} url={postUrl} />
                            </div>
                        </div>

                        {/* Subscribe Section */}
                        <Subscribe />

                        {/* Back to Blog */}
                        <div className="mt-12 text-center lg:text-left">
                            <Magnetic strength={0.2}>
                                <Link
                                    to={backUrl}
                                    className="inline-flex items-center gap-2 group px-8 py-3.5 bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-2xl text-[10px] font-black text-slate-700 dark:text-white uppercase tracking-[0.2em] hover:bg-primary-600 hover:text-white hover:border-primary-500 transition-all font-display"
                                >
                                    <span className="material-icons-outlined text-sm group-hover:-translate-x-1 transition-transform font-bold">west</span>
                                    {isDeveloper ? 'All Publications' : 'Back to Home'}
                                </Link>
                            </Magnetic>
                        </div>
                    </article>

                    {/* ── Right Sidebar (TOC) ── */}
                    <aside className="hidden lg:block w-52 shrink-0">
                        <div className="sticky top-32 self-start ml-0">
                            <TOC headings={headings} activeId={activeId} />
                        </div>
                    </aside>

                </div>
            </div>

            {/* ── Floating Controls ── */}
            <div className="fixed bottom-12 right-12 z-50 flex flex-col gap-4">
                <div className="bg-white/80 dark:bg-slate-900/80 backdrop-blur-3xl border border-slate-200 dark:border-white/10 rounded-full shadow-2xl p-1 shrink-0 overflow-hidden">
                    <ProgressCircle progress={readProgress} />
                </div>
            </div>

            {/* Floating Back Button (Mobile only or as extra) */}
            <div className="fixed bottom-6 left-6 z-50 lg:hidden">
                <Magnetic strength={0.2}>
                    <Link to={backUrl} className="w-12 h-12 bg-primary-600 text-white rounded-full flex items-center justify-center shadow-lg transition-all active:scale-95">
                        <span className="material-icons-outlined">west</span>
                    </Link>
                </Magnetic>
            </div>
        </div>
    )
}
