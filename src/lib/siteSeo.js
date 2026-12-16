export const site = {
  name: 'Nazmul Hasan Nokib',
  nameBn: 'নাজমুল হাসান নকিব',
  handle: 'nokib-web',
  defaultOrigin: 'https://nokib.upayache.com',
  image: '/nokib111.png',
  profiles: ['https://github.com/nokib-web', 'https://www.linkedin.com/in/nazmulhasan-nokib/'],
};

export const pages = {
  '/': {
    title: 'Nazmul Hasan Nokib | Full-Stack Developer Portfolio',
    heading: site.name,
    description: 'Portfolio of Nazmul Hasan Nokib, a full-stack web developer in Bangladesh. Explore e-commerce projects, React and Next.js applications, and technical writing.',
  },
  '/developer': {
    title: 'Full-Stack Web Development Projects | Nazmul Hasan Nokib',
    heading: 'Full-Stack Web Development Projects by Nazmul Hasan Nokib',
    description: 'See the developer portfolio of Nazmul Hasan Nokib, including Next.js storefronts, React applications, Node.js APIs, and project demos.',
  },
  '/ecommerce-development': {
    title: 'E-commerce Development Portfolio | Nazmul Hasan Nokib',
    heading: 'E-commerce Development Portfolio',
    description: 'Explore e-commerce development projects by Nazmul Hasan Nokib, including the NexCart storefront and the Custom Spark product catalog.',
  },
  '/developer/blog': {
    title: 'Web Development Blog | Nazmul Hasan Nokib',
    heading: 'Web Development Blog by Nazmul Hasan Nokib',
    description: 'Read Nazmul Hasan Nokib’s developer notes on React, Next.js, JavaScript, Node.js, and databases, with articles in English and Bangla.',
  },
  '/writer': {
    title: 'Writing and Essays | Nazmul Hasan Nokib',
    heading: 'Writing by Nazmul Hasan Nokib',
    description: 'Explore essays and personal writing by Nazmul Hasan Nokib.',
  },
  '/friend': {
    title: 'Personal Stories and Interests | Nazmul Hasan Nokib',
    heading: 'Personal Stories by Nazmul Hasan Nokib',
    description: 'Meet Nazmul Hasan Nokib through personal stories, interests, and voice notes.',
  },
  '/philosopher': {
    title: 'Philosophical Reflections | Nazmul Hasan Nokib',
    heading: 'Philosophical Reflections by Nazmul Hasan Nokib',
    description: 'Read reflections and thought experiments by Nazmul Hasan Nokib.',
  },
};

export function getPageSeo(pathname, origin) {
  const path = pathname.replace(/\/+$/, '') || '/';
  const page = Object.hasOwn(pages, path) ? pages[path] : null;
  const url = page ? new URL(path, origin).href : null;

  return {
    title: page?.title ?? pages['/'].title,
    description: page?.description ?? '',
    url,
    image: new URL(site.image, origin).href,
    type: path === '/' ? 'profile' : 'website',
  };
}

export function getProfileData(origin) {
  const home = new URL('/', origin).href;
  return {
    '@context': 'https://schema.org',
    '@type': 'ProfilePage',
    url: home,
    mainEntity: {
      '@type': 'Person',
      '@id': `${home}#nokib`,
      name: site.name,
      alternateName: ['Nokib', site.nameBn, site.handle],
      jobTitle: 'Full-Stack Web Developer',
      description: pages['/'].description,
      url: home,
      image: new URL(site.image, origin).href,
      sameAs: site.profiles,
    },
  };
}

export function getSeoTags(seo) {
  if (!seo.url) return [];

  return [
    ['meta', { name: 'description', content: seo.description }],
    ['link', { rel: 'canonical', href: seo.url }],
    ['meta', { property: 'og:site_name', content: `${site.name} Portfolio` }],
    ['meta', { property: 'og:type', content: seo.type }],
    ['meta', { property: 'og:title', content: seo.title }],
    ['meta', { property: 'og:description', content: seo.description }],
    ['meta', { property: 'og:url', content: seo.url }],
    ['meta', { property: 'og:image', content: seo.image }],
    ['meta', { property: 'og:image:alt', content: `Portrait of ${site.name}` }],
    ['meta', { name: 'twitter:card', content: 'summary' }],
  ];
}
