import { SITE, type Faq } from '../site';
import type { Airport } from '../data/airports';

const abs = (p: string) => new URL(p, SITE.url).href;

export const faqLd = (items: Faq[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((i) => ({
    '@type': 'Question',
    name: i.q,
    acceptedAnswer: { '@type': 'Answer', text: i.a },
  })),
});

export const listLd = (name: string, list: Airport[]) => ({
  '@context': 'https://schema.org',
  '@type': 'ItemList',
  name,
  itemListElement: list.map((a, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: a.name,
    url: abs(`/ceping/${a.slug}/`),
    item: { '@type': 'Service', name: a.name, url: abs(`/ceping/${a.slug}/`), description: a.summary, serviceType: '代理节点订阅服务（机场）', ...(a.priceFrom != null ? { offers: { '@type': 'Offer', price: a.priceFrom, priceCurrency: 'CNY', description: a.plan } } : {}) },
  })),
  numberOfItems: list.length,
});

export const articleLd = (o: { title: string; description: string; url: string; date: string; updated?: string; about?: string[] }) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: o.title.replace(/\s*[|｜]\s*[^|｜]*$/, ''),
  image: abs('/hero.jpg'),
  description: o.description,
  datePublished: o.date,
  dateModified: o.updated ?? o.date,
  mainEntityOfPage: abs(o.url),
  inLanguage: 'zh-CN',
  isAccessibleForFree: true,
  ...(o.about ? { about: o.about.map((x) => ({ '@type': 'Thing', name: x })) } : {}),
  author: SITE.author.name
    ? { '@type': 'Person', name: SITE.author.name, ...(SITE.author.title ? { jobTitle: SITE.author.title } : {}), ...(SITE.author.bio ? { description: SITE.author.bio } : {}), url: abs('/about/') }
    : { '@type': 'Organization', name: SITE.fullName, url: SITE.url },
  publisher: { '@type': 'Organization', name: SITE.fullName, url: SITE.url },
});

export const orgLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'Organization',
  '@id': `${SITE.url}/#org`,
  name: SITE.fullName,
  alternateName: SITE.name,
  url: SITE.url,
  logo: abs('/favicon.svg'),
  email: SITE.email,
});

export const siteLd = () => ({
  '@context': 'https://schema.org',
  '@type': 'WebSite',
  name: SITE.fullName,
  alternateName: SITE.name,
  url: SITE.url,
  inLanguage: 'zh-CN',
  description: SITE.tagline,
  publisher: { '@id': `${SITE.url}/#org` },
});
