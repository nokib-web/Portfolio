import { getEntityGraph, getSeoTags, site } from './siteSeo';

export function getSiteOrigin() {
  return document.querySelector('meta[name="portfolio-origin"]')?.content || site.defaultOrigin;
}

export function updateDocumentSeo(seo) {
  document.title = seo.title;
  document.head.querySelectorAll('[data-page-seo]').forEach((node) => node.remove());

  for (const [tag, attributes] of getSeoTags(seo)) {
    const node = document.createElement(tag);
    node.setAttribute('data-page-seo', '');
    for (const [name, value] of Object.entries(attributes)) node.setAttribute(name, value);
    document.head.append(node);
  }

  if (seo.type === 'profile') {
    const json = document.createElement('script');
    json.type = 'application/ld+json';
    json.setAttribute('data-page-seo', '');
    json.textContent = JSON.stringify(getEntityGraph(getSiteOrigin()));
    document.head.append(json);
  } else if (seo.articleSchema) {
    const json = document.createElement('script');
    json.type = 'application/ld+json';
    json.setAttribute('data-page-seo', '');
    json.textContent = JSON.stringify(seo.articleSchema);
    document.head.append(json);
  }
}
