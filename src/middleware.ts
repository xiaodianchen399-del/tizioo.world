// 全站用词规则：站名和首页主打「机场」，所以默认保留原文里的「机场」。
// 只有目标词本身是「梯子 XX」的几个栏目首页，才把正文里的「机场」写成「梯子」，让页面和它要吃的词一致。
// /tizi/（梯子推荐）和 /baike/（梯子是什么）原文就是按梯子写的，而且要讲两个词的区别，不做替换。
import { defineMiddleware } from 'astro:middleware';

// 目标词是「梯子测评、梯子价格对比、免费梯子、梯子软件、梯子使用教程、梯子避坑」的栏目首页
const TIZI_PAGES = ['/ceping/', '/duibi/', '/mianfei/', '/kehuduan/', '/jiaocheng/', '/bikeng/'];
// 不替换的固定说法：首页的主词、来源网站名、站名
const FIXED = ['机场推荐', '机场GitHub', '机场 GitHub', '机场指南'];

export const onRequest = defineMiddleware(async (ctx, next) => {
  const res = await next();
  const path = ctx.url.pathname;
  if (!TIZI_PAGES.includes(path) || !(res.headers.get('content-type') ?? '').includes('text/html')) return res;
  let html = await res.text();
  const held: string[] = [];
  const hold = (s: string) => { held.push(s); return `\u0000${held.length - 1}\u0000`; };
  // 指向其他页面的链接，连同锚文本保持原样（对方页面叫什么就写什么）
  html = html.replace(/<a\b[^>]*href="([^"]*)"[^>]*>[\s\S]*?<\/a>/g, (m, href) => {
    const p = href.split('#')[0];
    return p.startsWith('/') && !TIZI_PAGES.includes(p) && p !== '/tizi/' ? hold(m) : m;
  });
  // 关键词标签里故意同时写了两种叫法
  html = html.replace(/<meta name="keywords"[^>]*>/, (m) => hold(m));
  for (const f of FIXED) html = html.replaceAll(f, hold(f));
  html = html.replaceAll('机场', '梯子').replace(/\u0000(\d+)\u0000/g, (_, i) => held[Number(i)]);
  return new Response(html, { status: res.status, headers: res.headers });
});
