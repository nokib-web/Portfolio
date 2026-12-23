import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { getEntityGraph, getPageSeo, getSeoTags, pages, site } from '../src/lib/siteSeo.js';
import { IDENTITY, PERSONA_CARDS, SHARED_PROJECTS, VENTURES } from '../src/data/siteContent.js';
import { getAllPosts } from '../src/lib/posts.js';

const output = 'dist';
const origin = new URL(process.env.SEO_SITE_URL?.trim() || site.defaultOrigin);

if (
  origin.protocol !== 'https:' ||
  origin.username ||
  origin.password ||
  origin.pathname !== '/' ||
  origin.search ||
  origin.hash
) {
  throw new Error('SEO_SITE_URL must be an HTTPS origin such as https://example.com.');
}

const template = await readFile(join(output, 'index.html'), 'utf8');
const root = '<div id="root"></div>';
const titlePattern = /<title>[^<]*<\/title>/;
if (!template.includes(root)) {
  throw new Error('The portfolio HTML template is missing its React root.');
}

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => String(value).replace(/[&<>"']/g, (ch) => entities[ch]);
const preview = process.env.VERCEL_ENV === 'preview';
const originStr = origin.origin;
const posts = getAllPosts();

const sharedNav = `<nav aria-label="Portfolio">
  <a href="/">Home</a>
  <a href="/developer">The Builder</a>
  <a href="/writer">The Writer</a>
  <a href="/friend">The Friend</a>
  <a href="/philosopher">The Thinker</a>
  <a href="/developer/blog">Blog</a>
  <a href="/ecommerce-development">E-commerce</a>
</nav>`;

const seoStyles = `<style>
  .seo-page { box-sizing: border-box; max-width: 56rem; margin: 0 auto; padding: 2.5rem 1.25rem 4rem; background: #FAFAF9; color: #18181B; font: 1rem/1.7 'Inter', system-ui, -apple-system, sans-serif; }
  .seo-page h1 { font-family: 'Poppins', system-ui, sans-serif; font-weight: 600; font-size: clamp(2rem, 5vw, 3.25rem); line-height: 1.12; margin: 1.75rem 0 .75rem; letter-spacing: -.025em; }
  .seo-page h2 { font-family: 'Poppins', system-ui, sans-serif; font-weight: 600; font-size: 1.5rem; margin: 2rem 0 .5rem; }
  .seo-page h3 { font-family: 'Poppins', system-ui, sans-serif; font-weight: 600; font-size: 1.15rem; margin: 1.25rem 0 .35rem; }
  .seo-page a { color: #2563EB; text-decoration: underline; text-underline-offset: .2em; }
  .seo-page nav { display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; font-size: .95rem; border-bottom: 1px solid #E8E8EC; padding-bottom: 1rem; }
  .seo-page article { border-top: 1px solid #E8E8EC; margin-top: 1.25rem; padding-top: .75rem; }
  .seo-page ul { padding-left: 1.25rem; }
  .seo-page img { max-width: 240px; height: auto; display: block; margin: 1.25rem 0; border-radius: 12px; border: 1px solid #E8E8EC; }
</style>`;

function serializeLdJson(obj) {
  return JSON.stringify(obj).replace(/</g, '\\u003c');
}

function makeHead({ seo, ldJson = [], noindex = false }) {
  const tags = getSeoTags(seo).map(([tag, attributes]) => {
    const values = Object.entries(attributes).map(([name, value]) => `${name}="${escape(value)}"`);
    return `<${tag} data-page-seo ${values.join(' ')}>`;
  });

  for (const schema of ldJson) {
    tags.push(`<script type="application/ld+json" data-page-seo>${serializeLdJson(schema)}</script>`);
  }

  if (preview || noindex) {
    tags.push('<meta name="robots" content="noindex, follow">');
  }

  return [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="portfolio-origin" content="${escape(originStr)}">`,
    ...tags,
    seoStyles,
  ].join('\n    ');
}

function makeBreadcrumb(items) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: new URL(item.path, origin).href,
    })),
  };
}

function makeVenturesHtml() {
  return `<section aria-label="Current Ventures">
    <h2>Current Ventures</h2>
    ${VENTURES.map(
      (v) => `<article>
      <h3><a href="${escape(v.url)}">${escape(v.name)}</a> — ${escape(v.role)}</h3>
      <p>${escape(v.description)}</p>
    </article>`
    ).join('\n    ')}
  </section>`;
}

function makeProjectsHtml() {
  return `<section aria-label="Featured Projects">
    <h2>Featured Projects</h2>
    ${SHARED_PROJECTS.slice(0, 8)
      .map(
        (p) => `<article>
      <h3>${p.liveLink ? `<a href="${escape(p.liveLink)}">${escape(p.title)}</a>` : escape(p.title)}</h3>
      <p><strong>${escape(p.role || 'Developer')}</strong> — ${escape(p.description)}</p>
    </article>`
      )
      .join('\n    ')}
  </section>`;
}

function makePageBody(path, page) {
  if (path === '/') {
    return `<main class="seo-page">
      ${sharedNav}
      <h1>${escape(IDENTITY.fullName)}</h1>
      <p lang="bn">${escape(IDENTITY.nameBn)} · ${escape(IDENTITY.location)}</p>
      <p><strong>${escape(IDENTITY.headline)}</strong></p>
      <p>${escape(page.description)}</p>
      <img src="${escape(IDENTITY.portraitPublic)}" alt="Portrait of ${escape(IDENTITY.fullName)}" width="240" height="300" />
      ${makeVenturesHtml()}
      <section aria-label="Four Perspectives">
        <h2>One Person. Four Perspectives.</h2>
        <ul>
          ${PERSONA_CARDS.map(
            (c) => `<li><a href="${escape(c.route)}">${escape(c.number)} — ${escape(c.displayTitle)} (${escape(c.subtitle)})</a>: ${escape(c.description)}</li>`
          ).join('\n          ')}
        </ul>
      </section>
      <section aria-label="Contact">
        <h2>Contact</h2>
        <p><a href="mailto:${escape(IDENTITY.email)}">${escape(IDENTITY.email)}</a> · <a href="${escape(IDENTITY.github)}">GitHub</a> · <a href="${escape(IDENTITY.linkedin)}">LinkedIn</a></p>
      </section>
    </main>`;
  }

  if (path === '/developer') {
    return `<main class="seo-page">
      ${sharedNav}
      <h1>${escape(page.heading)}</h1>
      <p>${escape(page.description)}</p>
      ${makeVenturesHtml()}
      ${makeProjectsHtml()}
      <p>Explore the dedicated <a href="/ecommerce-development">E-commerce Development Portfolio</a> and <a href="/developer/blog">Web Development Blog</a>.</p>
    </main>`;
  }

  if (path === '/developer/blog') {
    return `<main class="seo-page">
      ${sharedNav}
      <h1>${escape(page.heading)}</h1>
      <p>${escape(page.description)}</p>
      <section aria-label="Articles">
        ${posts
          .map(
            (p) => `<article>
          <h2><a href="/developer/blog/${escape(p.slug)}">${escape(p.title)}</a></h2>
          <p>${escape(p.date)} · ${escape(p.readTime)} min read</p>
          <p>${escape(p.description)}</p>
        </article>`
          )
          .join('\n        ')}
      </section>
    </main>`;
  }

  return `<main class="seo-page">
    ${sharedNav}
    <h1>${escape(page.heading)}</h1>
    <p>${escape(page.description)}</p>
    <p><a href="/">Return to ${escape(IDENTITY.fullName)} Homepage</a></p>
  </main>`;
}

async function writePage(file, html) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

// 1. Pre-render primary pages
for (const [path, page] of Object.entries(pages)) {
  const file = join(output, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
  const isCommerce = path === '/ecommerce-development';
  const source = isCommerce ? await readFile(file, 'utf8') : template;
  if (!titlePattern.test(source)) {
    throw new Error(`HTML template for ${path} is missing its <title>.`);
  }

  const seo = getPageSeo(path, origin);
  const ldJson = [];
  if (path === '/') {
    ldJson.push(getEntityGraph(originStr));
  } else {
    ldJson.push(
      makeBreadcrumb([
        { name: 'Home', path: '/' },
        { name: page.heading, path },
      ])
    );
  }

  const headHtml = makeHead({ seo, ldJson });
  const html = source.replace(titlePattern, () => headHtml);
  await writePage(
    file,
    isCommerce ? html : html.replace(root, () => `<div id="root">${makePageBody(path, page)}</div>`)
  );
}

// 2. Pre-render every published MDX developer blog post route
const blogUrls = [];
for (const post of posts) {
  const postPath = `/developer/blog/${post.slug}`;
  const canonical = new URL(postPath, origin).href;
  const seo = {
    title: `${post.title} | ${site.name}`,
    description: post.description || `Article by ${site.name}.`,
    url: canonical,
    image: new URL(site.image, origin).href,
    type: 'article',
  };

  const ldJson = [
    {
      '@context': 'https://schema.org',
      '@type': 'BlogPosting',
      headline: post.title,
      description: seo.description,
      url: canonical,
      mainEntityOfPage: canonical,
      ...(post.date ? { datePublished: post.date } : {}),
      author: {
        '@type': 'Person',
        '@id': `${originStr}/#person`,
        name: site.name,
        url: `${originStr}/`,
      },
      publisher: {
        '@type': 'Person',
        '@id': `${originStr}/#person`,
        name: site.name,
      },
    },
    makeBreadcrumb([
      { name: 'Home', path: '/' },
      { name: 'Blog', path: '/developer/blog' },
      { name: post.title, path: postPath },
    ]),
  ];

  const body = `<main class="seo-page">
    ${sharedNav}
    <p><a href="/developer/blog">← Back to Web Development Blog</a></p>
    <h1>${escape(post.title)}</h1>
    <p>${escape(site.name)} · ${escape(post.date)} · ${escape(post.readTime)} min read</p>
    <p>${escape(seo.description)}</p>
  </main>`;

  const html = template
    .replace(titlePattern, () => makeHead({ seo, ldJson }))
    .replace(root, () => `<div id="root">${body}</div>`);

  await writePage(join(output, `${postPath.slice(1)}.html`), html);
  blogUrls.push({ loc: canonical, lastmod: post.date || undefined });
}

// 3. SPA fallback (app.html) for client-only routes like /writer/blog/:slug
await writePage(
  join(output, 'app.html'),
  template.replace(titlePattern, () =>
    makeHead({
      seo: {
        title: pages['/'].title,
        description: '',
        url: null,
        image: new URL(site.image, origin).href,
        type: 'website',
      },
      noindex: true,
    })
  )
);

// 4. Genuine static 404.html
const notFoundHtml = template
  .replace(titlePattern, () =>
    makeHead({
      seo: {
        title: `Page Not Found | ${site.name}`,
        description: 'The requested page could not be found.',
        url: null,
        image: new URL(site.image, origin).href,
        type: 'website',
      },
      noindex: true,
    })
  )
  .replace(
    root,
    () =>
      `<div id="root"><main class="seo-page">${sharedNav}<h1>404 — Page Not Found</h1><p>The page you requested could not be found.</p><p><a href="/">Return Home</a></p></main></div>`
  );
await writePage(join(output, '404.html'), notFoundHtml);

// 5. Generate sitemap.xml (excluding admin, login, api, preview)
const staticUrls = Object.keys(pages).map((path) => ({
  loc: new URL(path, origin).href,
  lastmod: undefined,
}));

const allSitemapEntries = [...staticUrls, ...blogUrls].map((entry) => {
  const lastmodTag = entry.lastmod ? `<lastmod>${escape(entry.lastmod)}</lastmod>` : '';
  return `  <url><loc>${escape(entry.loc)}</loc>${lastmodTag}</url>`;
});

await writeFile(
  join(output, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${allSitemapEntries.join('\n')}\n</urlset>\n`
);

// 6. Generate robots.txt
await writeFile(
  join(output, 'robots.txt'),
  `User-agent: *\nAllow: /\nDisallow: /api/\nDisallow: /admin/\nSitemap: ${new URL('/sitemap.xml', origin).href}\n`
);

console.log(`SEO build complete: ${Object.keys(pages).length} core pages, ${posts.length} blog posts, sitemap.xml, robots.txt, 404.html`);
