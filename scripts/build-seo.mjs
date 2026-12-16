import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { dirname, join } from 'node:path';
import { getPageSeo, getProfileData, getSeoTags, pages, site } from '../src/lib/siteSeo.js';

const output = 'dist';
const origin = new URL(
  process.env.SEO_SITE_URL?.trim() ||
  (process.env.VERCEL_PROJECT_PRODUCTION_URL
    ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    : site.defaultOrigin),
);

if (origin.protocol !== 'https:' || origin.username || origin.password || origin.pathname !== '/' || origin.search || origin.hash) {
  throw new Error('SEO_SITE_URL must be an HTTPS origin such as https://example.com.');
}

const template = await readFile(join(output, 'index.html'), 'utf8');
const root = '<div id="root"></div>';
const title = /<title>[^<]*<\/title>/;
if (!template.includes(root)) {
  throw new Error('The portfolio HTML template is missing its React root.');
}

const entities = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' };
const escape = (value) => String(value).replace(/[&<>"']/g, (character) => entities[character]);
const preview = process.env.VERCEL_ENV === 'preview';

const navigation = `<nav aria-label="Portfolio">
  <a href="/">Home</a>
  <a href="/developer">Developer portfolio</a>
  <a href="/ecommerce-development">E-commerce projects</a>
  <a href="/developer/blog">Developer blog</a>
</nav>`;

const styles = `<style>
  .seo-page { box-sizing: border-box; max-width: 52rem; margin: 0 auto; padding: 3rem 1.25rem; font: 1rem/1.65 system-ui, sans-serif; }
  .seo-page h1 { font-size: clamp(2rem, 6vw, 3.5rem); line-height: 1.1; margin: 2rem 0 1rem; }
  .seo-page h2 { font-size: 1.5rem; margin: 1.75rem 0 .5rem; }
  .seo-page a { color: inherit; text-decoration: underline; text-underline-offset: .2em; }
  .seo-page nav { display: flex; flex-wrap: wrap; gap: .5rem 1.25rem; }
  .seo-page article { border-top: 1px solid #64748b; margin-top: 1.5rem; }
</style>`;

function makeHead(path) {
  const seo = getPageSeo(path, origin);
  const tags = getSeoTags(seo).map(([tag, attributes]) => {
    const values = Object.entries(attributes).map(([name, value]) => `${name}="${escape(value)}"`);
    return `<${tag} data-page-seo ${values.join(' ')}>`;
  });
  if (path === '/') {
    const json = JSON.stringify(getProfileData(origin)).replace(/</g, '\\u003c');
    tags.push(`<script type="application/ld+json" data-page-seo>${json}</script>`);
  }
  if (preview) tags.push('<meta name="robots" content="noindex, follow">');
  return [
    `<title>${escape(seo.title)}</title>`,
    `<meta name="portfolio-origin" content="${escape(origin.origin)}">`,
    ...tags,
    styles,
  ].join('\n    ');
}

function makePortfolioBody(path, page) {
  const links = path === '/' ? `<p lang="bn">${escape(site.nameBn)}</p>
    <nav aria-label="Personal portfolios"><a href="/writer">Writer</a><a href="/friend">Friend</a><a href="/philosopher">Philosopher</a></nav>` : '';
  const featured = path === '/developer'
    ? '<h2>Selected e-commerce projects</h2><p>Explore the <a href="/ecommerce-development">NexCart storefront and Custom Spark product catalog</a>.</p>'
    : '';
  return `<main class="seo-page">${navigation}<h1>${escape(page.heading)}</h1><p>${escape(page.description)}</p>${links}${featured}</main>`;
}

async function writePage(file, html) {
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, html);
}

for (const [path, page] of Object.entries(pages)) {
  const file = join(output, path === '/' ? 'index.html' : `${path.slice(1)}.html`);
  const isCommerce = path === '/ecommerce-development';
  const source = isCommerce ? await readFile(file, 'utf8') : template;
  if (!title.test(source)) throw new Error(`The HTML template for ${path} is missing its title.`);

  const html = source.replace(title, () => makeHead(path));
  await writePage(file, isCommerce ? html : html.replace(root, () => `<div id="root">${makePortfolioBody(path, page)}</div>`));
}

await writeFile(join(output, 'app.html'), template.replace(title, () => makeHead('/app')));

const urls = Object.keys(pages).map((path) => `  <url><loc>${escape(new URL(path, origin).href)}</loc></url>`);
await writeFile(join(output, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join('\n')}\n</urlset>\n`);
await writeFile(join(output, 'robots.txt'), `User-agent: *\nDisallow: /api/\nSitemap: ${new URL('/sitemap.xml', origin).href}\n`);
