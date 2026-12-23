import { IDENTITY, VENTURES } from '../data/siteContent.js';

export const site = {
  name: IDENTITY.fullName,
  nameBn: IDENTITY.nameBn,
  handle: IDENTITY.handle,
  defaultOrigin: IDENTITY.origin,
  image: IDENTITY.ogImage,
  portrait: IDENTITY.portraitPublic,
  profiles: IDENTITY.sameAs,
};

export const pages = {
  '/': {
    title: 'Nazmul Hasan Nokib | Founder & Full-Stack Developer',
    heading: IDENTITY.fullName,
    description:
      'Nazmul Hasan Nokib is the Founder & CEO of Upay Ache, Co-Founder of NRAT Labs and a full-stack developer based in Dhaka, Bangladesh. Explore his work and writing.',
  },
  '/developer': {
    title: 'Developer Portfolio & Ventures | Nazmul Hasan Nokib',
    heading: 'Full-Stack Developer & Technology Entrepreneur',
    description:
      'Explore software engineering projects, current ventures (Upay Ache and NRAT Labs), career timeline, and technical capabilities of Nazmul Hasan Nokib in Dhaka, Bangladesh.',
  },
  '/ecommerce-development': {
    title: 'E-commerce Development Portfolio | Nazmul Hasan Nokib',
    heading: 'E-commerce Development Portfolio',
    description:
      'Explore e-commerce development projects by Nazmul Hasan Nokib, including the NexCart storefront and the Custom Spark product catalog.',
  },
  '/developer/blog': {
    title: 'Web Development Blog | Nazmul Hasan Nokib',
    heading: 'Web Development Blog by Nazmul Hasan Nokib',
    description:
      'Read technical notes and essays on React, Next.js, JavaScript, Node.js, PostgreSQL, MongoDB, and software architecture in English and Bangla.',
  },
  '/writer': {
    title: 'Writing and Essays | Nazmul Hasan Nokib',
    heading: 'Writing by Nazmul Hasan Nokib',
    description:
      'Explore essays, personal narratives, and literary reflections by Nazmul Hasan Nokib.',
  },
  '/friend': {
    title: 'Life Beyond the Screen | Nazmul Hasan Nokib',
    heading: 'Life Beyond the Screen',
    description:
      'Get to know Nazmul Hasan Nokib outside the terminal — roadside tea, cycling routes, books, travel memories, and conversations.',
  },
  '/philosopher': {
    title: 'The Thinker — Reflections & Inquiry | Nazmul Hasan Nokib',
    heading: 'Questions Worth Exploring',
    description:
      'A personal knowledge journal by Nazmul Hasan Nokib exploring cosmology, Islamic epistemology, human psychology, ethics, and civilization.',
  },
};

export function getPageSeo(pathname, origin) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  const url = page ? new URL(path, origin).href : null;

  return {
    title: page?.title ?? pages['/'].title,
    description: page?.description ?? pages['/'].description,
    url,
    image: new URL(site.image, origin).href,
    type: path === '/' ? 'profile' : 'website',
  };
}

export function getEntityGraph(origin) {
  const base = origin.endsWith('/') ? origin.slice(0, -1) : origin;
  const home = `${base}/`;
  const personId = `${base}/#person`;
  const websiteId = `${base}/#website`;
  const upayAcheId = `${VENTURES[0].url}/#organization`;
  const nratLabsId = `${VENTURES[1].url}/#organization`;

  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'WebSite',
        '@id': websiteId,
        url: home,
        name: `${IDENTITY.fullName} Portfolio`,
        alternateName: IDENTITY.nameBn,
        publisher: { '@id': personId },
      },
      {
        '@type': 'Organization',
        '@id': upayAcheId,
        name: VENTURES[0].name,
        url: VENTURES[0].url,
        description: VENTURES[0].description,
        founder: { '@id': personId },
      },
      {
        '@type': 'Organization',
        '@id': nratLabsId,
        name: VENTURES[1].name,
        url: VENTURES[1].url,
        description: VENTURES[1].description,
        founder: { '@id': personId },
      },
      {
        '@type': 'Person',
        '@id': personId,
        name: IDENTITY.fullName,
        alternateName: [IDENTITY.nameBn, 'Nazmul Nokib', IDENTITY.shortName, IDENTITY.handle],
        url: home,
        image: `${base}${IDENTITY.portraitPublic}`,
        email: `mailto:${IDENTITY.email}`,
        jobTitle: [
          'Founder & CEO of Upay Ache',
          'Co-Founder of NRAT Labs',
          'Full-Stack Web Developer',
        ],
        homeLocation: {
          '@type': 'Place',
          name: IDENTITY.location,
        },
        description: pages['/'].description,
        knowsAbout: IDENTITY.knowsAbout,
        sameAs: IDENTITY.sameAs,
        founder: [{ '@id': upayAcheId }, { '@id': nratLabsId }],
        affiliation: [{ '@id': upayAcheId }, { '@id': nratLabsId }],
      },
      {
        '@type': 'ProfilePage',
        '@id': `${home}#profilepage`,
        url: home,
        name: pages['/'].title,
        description: pages['/'].description,
        isPartOf: { '@id': websiteId },
        mainEntity: { '@id': personId },
      },
    ],
  };
}

export function getProfileData(origin) {
  return getEntityGraph(origin);
}

export function getSeoTags(seo) {
  if (!seo.url) return [];

  return [
    ['meta', { name: 'description', content: seo.description }],
    ['link', { rel: 'canonical', href: seo.url }],
    ['meta', { property: 'og:site_name', content: `${site.name}` }],
    ['meta', { property: 'og:type', content: seo.type }],
    ['meta', { property: 'og:title', content: seo.title }],
    ['meta', { property: 'og:description', content: seo.description }],
    ['meta', { property: 'og:url', content: seo.url }],
    ['meta', { property: 'og:image', content: seo.image }],
    ['meta', { property: 'og:image:width', content: '1200' }],
    ['meta', { property: 'og:image:height', content: '630' }],
    ['meta', { property: 'og:image:alt', content: `${site.name} — Founder & Full-Stack Developer` }],
    ['meta', { name: 'twitter:card', content: 'summary_large_image' }],
    ['meta', { name: 'twitter:title', content: seo.title }],
    ['meta', { name: 'twitter:description', content: seo.description }],
    ['meta', { name: 'twitter:image', content: seo.image }],
  ];
}
