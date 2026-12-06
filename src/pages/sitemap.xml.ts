import { SITE, NAV, MORE, CATS, FOOTER_INFO } from '../site';
import { airports, byCat, filled } from '../data/airports';
import { TOPICS } from '../data/topics';
import { clients } from '../data/clients';
import { posts } from '../lib/posts';

export function GET() {
  const urls: { loc: string; lastmod: string }[] = [
    { loc: '/', lastmod: SITE.updated },
    ...TOPICS.filter((t) => filled.some(t.pick)).map((t) => ({ loc: `/changjing/${t.slug}/`, lastmod: SITE.updated })),
    ...[...NAV, ...MORE].filter((n) => n.href !== '/').map((n) => ({ loc: n.href, lastmod: SITE.updated })),
    ...CATS.filter((c) => byCat(c.slug).length > 0).map((c) => ({ loc: `/jichang/${c.slug}/`, lastmod: SITE.updated })),
    // 示例测评页不进 sitemap
    ...airports.filter((a) => a.indexable).map((a) => ({ loc: `/ceping/${a.slug}/`, lastmod: a.updated })),
    ...clients.map((c) => ({ loc: `/kehuduan/${c.slug}/`, lastmod: SITE.updated })),
    ...posts.map((p) => ({ loc: p.url, lastmod: p.updated ?? p.date })),
    ...FOOTER_INFO.map((n) => ({ loc: n.href, lastmod: SITE.updated })),
  ];
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n` +
    urls.map((u) => `  <url><loc>${SITE.url}${u.loc}</loc><lastmod>${u.lastmod}</lastmod></url>`).join('\n') +
    `\n</urlset>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
