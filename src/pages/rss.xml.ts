import { SITE } from '../site';
import { posts } from '../lib/posts';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

export function GET() {
  const items = posts
    .map(
      (p) =>
        `  <item><title>${esc(p.title)}</title><link>${SITE.url}${p.url}</link><guid>${SITE.url}${p.url}</guid>` +
        `<pubDate>${new Date(p.date).toUTCString()}</pubDate><description>${esc(p.description)}</description></item>`,
    )
    .join('\n');
  const body =
    `<?xml version="1.0" encoding="UTF-8"?>\n<rss version="2.0"><channel>\n` +
    `  <title>${esc(SITE.fullName)}</title><link>${SITE.url}/</link><description>${esc(SITE.tagline)}</description><language>zh-CN</language>\n` +
    items +
    `\n</channel></rss>\n`;
  return new Response(body, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
}
