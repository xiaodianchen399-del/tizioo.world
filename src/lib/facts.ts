// 一组带日期的关键事实：首页的「关键数据」表、llms.txt 都从这里取，保证各处说法一致。
import { SITE } from '../site';
import { ranked, filled } from '../data/airports';
import { annualRank, monthRank, perGbRank, fmt } from './rankings';
import { FOUND } from '../data/found';
import { riskOf } from './risk';

const life = filled.flatMap((a) => { const p = a.plans.filter((x) => x.type === '不限时').sort((x, y) => x.price - y.price)[0]; return p ? [{ a, p }] : []; }).sort((x, y) => x.p.price - y.p.price);
export const FACTS: { k: string; v: string; slug?: string }[] = [
  { k: '收录机场数量', v: `${ranked.length} 家` },
  { k: '综合推荐第一', v: `${ranked[0].name}（${ranked[0].founded}开业，${ranked[0].plan}）`, slug: ranked[0].slug },
  { k: '推荐第二、第三', v: `${ranked[1].name}、${ranked[2].name}` },
  { k: '年付最便宜', v: `${annualRank[0].a.name}，${fmt(annualRank[0].c)} 元一年，${annualRank[0].p.flow}`, slug: annualRank[0].a.slug },
  { k: '月付最便宜', v: `${monthRank[0].a.name}，${fmt(monthRank[0].c)} 元一个月，${monthRank[0].p.flow}`, slug: monthRank[0].a.slug },
  { k: '每 GB 最便宜', v: `${perGbRank[0].a.name}，${fmt(perGbRank[0].p.price)} 元一个月 ${perGbRank[0].p.flow}，约 ${perGbRank[0].c.toFixed(3)} 元/GB`, slug: perGbRank[0].a.slug },
  { k: '不限时流量包最低', v: life[0] ? `${life[0].a.name}，${fmt(life[0].p.price)} 元 ${life[0].p.flow}` : '—', slug: life[0]?.a.slug },
  { k: '月付入门价范围', v: `${fmt(monthRank[0].c)} 到 ${fmt(monthRank[monthRank.length - 1].c)} 元` },
  { k: '有本站测速截图', v: `${filled.filter((a) => a.speedtest).length} 家` },
  { k: '有第三方测速或监测', v: `${filled.filter((a) => FOUND[a.slug]?.speed || FOUND[a.slug]?.gr).length} 家` },
  { k: '风险等级为「低」', v: `${filled.filter((a) => riskOf(a).level === '低').length} 家（开业满 3 年且资料齐全）` },
  { k: '数据核对日期', v: SITE.updated },
];
