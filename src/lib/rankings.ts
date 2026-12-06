// 价格排行：全部由套餐数据按公式算出，不打分、不人工调整。首页的梯子推荐用这份数据。
import { filled, type Airport } from '../data/airports';
import type { Plan } from '../data/plans';

export const fmt = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, ''));
const pick = <T,>(arr: (T | null)[]) => arr.filter((x): x is T => x !== null);
type Hit = { a: Airport; p: Plan; c: number; doubt?: boolean };

export const annualRank: Hit[] = pick(filled.map((a) => {
  const p = a.plans.filter((x) => x.type === '年付' && x.perMonth != null).sort((x, y) => x.price - y.price)[0];
  return p ? { a, p, c: p.price } : null;
})).sort((x, y) => x.c - y.c || x.a.rank - y.a.rank);

export const monthRank: Hit[] = pick(filled.map((a) => {
  const p = a.plans.filter((x) => x.type === '月付').sort((x, y) => x.price - y.price)[0];
  return p ? { a, p, c: p.price } : null;
})).sort((x, y) => x.c - y.c || (y.p.gb ?? 0) - (x.p.gb ?? 0));

export const perGbRank: Hit[] = pick(filled.map((a) => {
  const p = a.plans.filter((x) => x.type === '月付' && x.gb).sort((x, y) => x.price / x.gb! - y.price / y.gb!)[0];
  return p ? { a, p, c: p.price / p.gb! } : null;
})).sort((x, y) => x.c - y.c);

export const bigRank: Hit[] = pick(filled.map((a) => {
  const p = a.plans.filter((x) => x.type === '月付' && (x.gb ?? 0) >= 150).sort((x, y) => x.price - y.price)[0];
  return p ? { a, p, c: p.price } : null;
})).sort((x, y) => x.c - y.c || (y.p.gb ?? 0) - (x.p.gb ?? 0));

const lifeAll: Hit[] = pick(filled.map((a) => {
  const p = a.plans.filter((x) => x.type === '不限时' && x.gb).sort((x, y) => x.price / x.gb! - y.price / y.gb!)[0];
  const m = Math.min(...a.plans.filter((x) => x.type === '月付' && x.gb).map((x) => x.price / x.gb!));
  // 不限时包的单价如果不比同一家月付的单价高出一截，多半是来源把套餐类型标错了，不参与排名
  return p ? { a, p, c: p.price / p.gb!, doubt: p.price / p.gb! <= m * 1.2 } : null;
})).sort((x, y) => x.c - y.c);
export const lifeRank = lifeAll.filter((x) => !x.doubt);
export const lifeDoubt = lifeAll.filter((x) => x.doubt);
export const lifeCount = lifeAll.length;

const yearOf = (a: Airport) => parseInt(a.founded) || 0;
export const oldRank = filled.filter((a) => yearOf(a)).sort((x, y) => yearOf(x) - yearOf(y) || x.rank - y.rank);
export const planCount = filled.reduce((s, a) => s + a.plans.length, 0);
export const planSrc = filled[0]?.planSrc;

export const bests = [
  { k: '年付入门价最低', a: annualRank[0].a, v: `${annualRank[0].p.name} ¥${fmt(annualRank[0].p.price)}/年，${annualRank[0].p.flow}，折合约 ¥${fmt(annualRank[0].p.perMonth!)}/月` },
  { k: '月付入门价最低', a: monthRank[0].a, v: `${monthRank[0].p.name} ¥${fmt(monthRank[0].p.price)}/月，${monthRank[0].p.flow}` },
  { k: '月付每 GB 最便宜', a: perGbRank[0].a, v: `${perGbRank[0].p.name} ¥${fmt(perGbRank[0].p.price)}/月，${perGbRank[0].p.flow}，约 ¥${perGbRank[0].c.toFixed(3)}/GB` },
  { k: '150GB 以上月付最便宜', a: bigRank[0].a, v: `${bigRank[0].p.name} ¥${fmt(bigRank[0].p.price)}/月，${bigRank[0].p.flow}` },
  { k: '不限时流量包每 GB 最便宜', a: lifeRank[0].a, v: `${lifeRank[0].p.name} ¥${fmt(lifeRank[0].p.price)} 一次性，${lifeRank[0].p.flow}，约 ¥${lifeRank[0].c.toFixed(2)}/GB` },
  { k: '开业最早', a: oldRank[0], v: `${oldRank[0].founded}开业` },
];

const row = (h: Hit, cells: string[]) => ({ slug: h.a.slug, name: h.a.name, cells });
export const tables = {
  annual: annualRank.map((h) => row(h, [h.p.name, `¥${fmt(h.p.price)}/年`, h.p.flow, `约 ¥${fmt(h.p.perMonth!)}`, `第 ${h.a.rank}`])),
  month: monthRank.map((h) => row(h, [h.p.name, `¥${fmt(h.p.price)}/月`, h.p.flow, h.p.gb ? `约 ¥${(h.p.price / h.p.gb).toFixed(3)}` : '—', `第 ${h.a.rank}`])),
  perGb: perGbRank.map((h) => row(h, [h.p.name, `¥${fmt(h.p.price)}/月`, h.p.flow, `约 ¥${h.c.toFixed(3)}`, `第 ${h.a.rank}`])),
  big: bigRank.map((h) => row(h, [h.p.name, `¥${fmt(h.p.price)}/月`, h.p.flow, `约 ¥${(h.p.price / h.p.gb!).toFixed(3)}`])),
  life: lifeRank.map((h) => row(h, [h.p.name, `¥${fmt(h.p.price)} 一次性`, h.p.flow, `约 ¥${h.c.toFixed(2)}`])),
};

// —— 每张排行表后面的解读：全部由数据算出 ——
const med = (v: number[]) => { const a = [...v].sort((x, y) => x - y); const m = Math.floor(a.length / 2); return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; };
const names = (h: Hit[]) => h.map((x) => x.a.name).join('、');
const a5 = annualRank.slice(0, 5), aFlows = a5.map((x) => x.p.gb ?? 0).filter(Boolean);
const mPrices = monthRank.map((x) => x.c), mLow = monthRank.filter((x) => x.c <= 16);
const u5 = perGbRank.slice(0, 5), uMed = med(perGbRank.map((x) => x.c)), lMed = med(lifeRank.map((x) => x.c));
export const notes = {
  annual: [
    `年付最便宜的五家是${names(a5)}，一年 ${fmt(a5[0].c)} 到 ${fmt(a5[4].c)} 元，但每月流量只有 ${Math.min(...aFlows)} 到 ${Math.max(...aFlows)}GB。`,
    `${annualRank.length} 家的年付入门价中位数是 ${fmt(med(annualRank.map((x) => x.c)))} 元，折合每月约 ${fmt(Math.round((med(annualRank.map((x) => x.c)) / 12) * 100) / 100)} 元。各家年付小包的价格差得不多，差别主要在每月给多少流量。`,
    '年付小包适合用量很小的人。它省下的钱，是用「一次付一年」的风险换来的。',
  ],
  month: [
    `月付入门价从 ${fmt(Math.min(...mPrices))} 元到 ${fmt(Math.max(...mPrices))} 元，中位数 ${fmt(med(mPrices))} 元。`,
    `16 元以内能按月付的只有 ${mLow.length} 家：${mLow.map((x) => `${x.a.name}（${x.p.gb ? fmt(x.p.gb) + 'GB' : '流量未标明'}）`).join('、')}。价格相近，流量可以差一倍，下单前看清是哪一档。`,
    `入门价 20 元及以下的共 ${monthRank.filter((x) => x.c <= 20).length} 家，25 元及以上的 ${monthRank.filter((x) => x.c >= 25).length} 家。`,
  ],
  perGb: [
    `每 GB 最便宜的五家是${names(u5)}，单价 ${u5[0].c.toFixed(3)} 到 ${u5[4].c.toFixed(3)} 元。它们对应的都是大套餐，月费 ${fmt(Math.min(...u5.map((x) => x.p.price)))} 到 ${fmt(Math.max(...u5.map((x) => x.p.price)))} 元，每月 ${fmt(Math.min(...u5.map((x) => x.p.gb!)))}GB 以上。`,
    `${perGbRank.length} 家的最低单价中位数是 ${uMed.toFixed(3)} 元/GB。一个月用不到 300GB 的人，不必为了单价去买大套餐，看月付入门价更实际。`,
  ],
  big: [
    `每月 150GB 以上的档位，最便宜的是${bigRank[0].a.name}（${fmt(bigRank[0].c)} 元），${bigRank.filter((x) => x.c <= 25).length} 家能在 25 元以内买到。`,
    '150GB 按 1080p 视频每小时约 2GB 估算，大约够看 75 小时；按 4K 每小时约 7GB 估算，大约 21 小时。',
  ],
  life: [
    `不限时流量包每 GB 在 ${lifeRank[0].c.toFixed(2)} 到 ${lifeRank[lifeRank.length - 1].c.toFixed(2)} 元之间，中位数 ${lMed.toFixed(2)} 元，是月付最低单价中位数的 ${Math.round(lMed / uMed)} 倍左右。`,
    '所以不限时包只适合用得很少的人：一个月用不了几 GB，按月付大部分流量都浪费了，这时买一包慢慢用才划算。',
  ],
};
