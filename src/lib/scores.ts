// 数据评分：只用能核对的数据（价格、流量、套餐、开业年份、资料来源）按公式算，不含速度和稳定性。
// 它和「推荐顺序」是两回事：推荐顺序是编辑判断，数据评分是计算结果。
import { filled, type Airport } from '../data/airports';
import { SITE } from '../site';

export const DIMS = [
  { key: 'entry', name: '月付门槛', weight: 20, how: '每家最便宜的月付套餐价格，越低越好', rule: '按名次换算：最低的 10 分，最高的 5 分' },
  { key: 'unit', name: '流量单价', weight: 20, how: '每家每 GB 最便宜的月付套餐单价，越低越好', rule: '按名次换算：最低的 10 分，最高的 5 分' },
  { key: 'line', name: '线路与节点', weight: 15, how: '资料里有没有标注专线、有没有写明协议、节点数量是否在 60 个以上、是否标称不限设备', rule: '5 分起，每满足一项加 1.25 分。依据是品牌和第三方资料里的说法，不是实测' },
  { key: 'flex', name: '套餐灵活度', weight: 10, how: '有没有年付小包、不限时流量包、季付或半年付、月付档位是否不少于 4 个', rule: '5 分起，每满足一项加 1.25 分' },
  { key: 'age', name: '运营年限', weight: 15, how: '按开业年份算已运营的年数', rule: '5 分起，每满一年加 1 分，封顶 10 分；查不到开业年份按 5 分' },
  { key: 'proof', name: '资料透明度', weight: 20, how: '本站有没有品牌资料、有没有测速截图、第三方价格能否互相印证', rule: '5 分起：有品牌资料加 2 分，有测速截图加 2 分，价格被另一来源印证加 1 分' },
] as const;
export type DimKey = (typeof DIMS)[number]['key'];
export type Score = Record<DimKey, number> & { total: number };

const byRank = (vals: (number | null)[]) => {
  // 值越小越好。第一名 10 分，最后一名 5 分；没有数据的 5 分。
  const sorted = [...new Set(vals.filter((v): v is number => v != null))].sort((a, b) => a - b);
  return vals.map((v) => (v == null ? 5 : sorted.length < 2 ? 10 : 10 - (5 * sorted.indexOf(v)) / (sorted.length - 1)));
};
const entryPrice = (a: Airport) => {
  const m = a.plans.filter((p) => p.type === '月付').map((p) => p.price);
  return m.length ? Math.min(...m) : a.priceNote === '月付' ? a.priceFrom : null;
};
const unitPrice = (a: Airport) => {
  const m = a.plans.filter((p) => p.type === '月付' && p.gb).map((p) => p.price / p.gb!);
  return m.length ? Math.min(...m) : a.perGb;
};
const flex = (a: Airport) =>
  5 + 1.25 * [
    a.plans.some((p) => p.type === '年付'),
    a.plans.some((p) => p.type === '不限时'),
    a.plans.some((p) => p.others.length > 0),
    a.plans.filter((p) => p.type === '月付').length >= 4,
  ].filter(Boolean).length;
const age = (a: Airport) => {
  const y = parseInt(a.founded);
  return y ? Math.min(10, 5 + Math.max(0, SITE.year - y)) : 5;
};
const line = (a: Airport) =>
  5 + 1.25 * [
    /IEPL|IPLC|专线/.test(a.lines),
    !/未提供/.test(a.protocols),
    (parseInt(a.nodes?.count ?? '') || 0) >= 60 || /60\+/.test(a.lines),
    /不限/.test(a.nodes?.devices ?? '') || /不限/.test(a.devices),
  ].filter(Boolean).length;
const proof = (a: Airport) => 5 + (a.dataFrom === 'own' ? 2 : 0) + (a.speedtest ? 2 : 0) + (a.planSrc?.check.some(([, ok]) => ok) ? 1 : 0);

const e = byRank(filled.map(entryPrice));
const u = byRank(filled.map(unitPrice));
const r1 = (v: number) => Math.round(v * 10) / 10;
export const SCORES: Record<string, Score> = Object.fromEntries(
  filled.map((a, i) => {
    const s = { entry: r1(e[i]), unit: r1(u[i]), line: r1(line(a)), flex: r1(flex(a)), age: r1(age(a)), proof: r1(proof(a)) };
    const total = r1(DIMS.reduce((sum, d) => sum + s[d.key] * d.weight, 0) / 100);
    return [a.slug, { ...s, total }];
  }),
);
export const scoreOf = (slug: string) => SCORES[slug];
export const topBy = (key: DimKey | 'total', n = 5) =>
  [...filled].sort((x, y) => SCORES[y.slug][key] - SCORES[x.slug][key] || x.rank - y.rank).slice(0, n);
