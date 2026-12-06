// 机场品牌结构化数据文件：/brands.json （机器可读，和页面用的是同一份数据）
import { airports, SPEEDTEST_REVIEW } from '../data/airports';

export function GET() {
  const brands = airports.map((a) => ({
    slug: a.slug,
    name: a.name,
    rank: a.rank,
    dataStatus: a.sample ? 'unverified' : a.dataFrom === 'own' ? 'vendor' : 'third-party',
    plans: a.plans,
    planSource: a.planSrc ?? null,
    indexable: a.indexable,
    officialSite: '待核实',
    affiliateUrl: a.url || null,
    founded: a.founded || '待核实',
    entryPlan: a.sample ? '待核实' : a.plan,
    priceFrom: a.priceFrom,
    priceType: a.priceNote ?? '待核实',
    monthlyGb: a.gb,
    perGb: a.perGb != null ? Number(a.perGbText) : null,
    lines: a.sample ? '待核实' : a.lines,
    protocols: a.sample ? '待核实' : a.protocols,
    client: a.clientNote ?? '待核实',
    unlock: a.sample ? '待核实' : a.unlock,
    payment: a.payment ?? '待核实',
    coupon: a.coupon ?? null,
    summary: a.summary || null,
    fit: a.fit || null,
    notFor: a.notFor ?? null,
    pros: a.pros,
    cons: a.cons,
    caution: a.caution ?? null,
    story: a.story ?? null,
    cats: a.cats,
    speedtest: a.speedtest
      ? { ...a.speedtest, image: `/speedtest/${a.slug}.jpg`, dataStatus: 'measured', reviewStatus: SPEEDTEST_REVIEW }
      : null,
    source: a.source,
    verifiedAt: a.verifiedAt,
    updated: a.updated,
  }));
  return new Response(JSON.stringify({ generated: new Date().toISOString().slice(0, 10), count: brands.length, brands }, null, 2), {
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
  });
}
