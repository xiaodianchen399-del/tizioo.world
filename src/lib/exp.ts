// 「体验参考分」：把第三方网站公开的速度、稳定性、解锁评分取平均。不是本站的测试结果。
import { THIRD } from '../data/thirdparty';
import { filled, type Airport } from '../data/airports';

export type Exp = { speed: number; stability: number; unlock: number; total: number; sources: string[] };
const avg = (v: number[]) => Math.round((v.reduce((a, b) => a + b, 0) / v.length) * 10) / 10;

export const EXP: Record<string, Exp> = Object.fromEntries(
  filled.flatMap((a) => {
    const t = THIRD[a.slug];
    const src = [t?.jg && { n: '机场GitHub', s: t.jg }, t?.yz && { n: '优质梯子', s: t.yz }].filter(Boolean) as { n: string; s: { speed: number; stability: number; unlock: number } }[];
    if (!src.length) return [];
    const speed = avg(src.map((x) => x.s.speed)), stability = avg(src.map((x) => x.s.stability)), unlock = avg(src.map((x) => x.s.unlock));
    return [[a.slug, { speed, stability, unlock, total: avg([speed, stability, unlock]), sources: src.map((x) => x.n) }]];
  }),
);
export const expOf = (slug: string): Exp | undefined => EXP[slug];
export const withExp: Airport[] = filled.filter((a) => EXP[a.slug]);
// 排名只在「两个来源都有评分」的品牌里排：只有一个来源时，分数高低更多反映那个网站的打分习惯，不适合互相比。
export const twoSrc: Airport[] = withExp.filter((a) => EXP[a.slug].sources.length >= 2);
export const topExp = (key: 'speed' | 'stability' | 'unlock' | 'total', n = 5) =>
  [...twoSrc].sort((x, y) => EXP[y.slug][key] - EXP[x.slug][key] || EXP[y.slug].sources.length - EXP[x.slug].sources.length || x.rank - y.rank).slice(0, n);
