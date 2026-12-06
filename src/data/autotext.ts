// 没有站长资料的品牌：用它自己的套餐表写出各不相同的点评。
// 每句话都能在套餐表里找到对应的数字，不含任何使用体验的说法。
import type { Airport } from './airports';

const f = (v: number) => (Number.isInteger(v) ? String(v) : v.toFixed(2).replace(/0$/, ''));
const monthly = (a: Airport) => a.plans.filter((p) => p.type === '月付').sort((x, y) => x.price - y.price);
const unitBest = (a: Airport) => monthly(a).filter((p) => p.gb).sort((x, y) => x.price / x.gb! - y.price / y.gb!)[0];
const rankOf = (vals: (number | null)[], v: number) => [...new Set(vals.filter((x): x is number => x != null))].sort((x, y) => x - y).indexOf(v) + 1;

export function autoText(a: Airport, all: Airport[]): Partial<Airport> {
  const m = monthly(a);
  const e = m[0];
  if (!e) return {};
  const best = unitBest(a);
  const top = m[m.length - 1];
  const ann = a.plans.filter((p) => p.type === '年付').sort((x, y) => x.price - y.price)[0];
  const lifes = a.plans.filter((p) => p.type === '不限时' && p.gb).sort((x, y) => x.price / x.gb! - y.price / y.gb!);
  const others = all.filter((x) => x.slug !== a.slug && monthly(x).length > 0);
  const n = others.length + 1;

  const entryRank = rankOf(all.map((x) => monthly(x)[0]?.price ?? null), e.price);
  const unit = best ? best.price / best.gb! : null;
  const unitRank = unit != null ? rankOf(all.map((x) => { const b = unitBest(x); return b ? b.price / b.gb! : null; }), unit) : 0;
  const annRank = ann ? rankOf(all.map((x) => x.plans.filter((p) => p.type === '年付').sort((p, q) => p.price - q.price)[0]?.price ?? null), ann.price) : 0;
  const line = /未提供/.test(a.lines) ? '' : a.lines;
  const year = parseInt(a.founded) || 0;
  const eg = e.gb ? `${f(e.gb)}GB` : '流量未标明';

  // —— 一句话结论：挑这家最突出的一点 ——
  let lead: string;
  if (entryRank <= 3) lead = `月付门槛在 ${n} 家里第 ${entryRank} 低，${f(e.price)} 元就能按月用上`;
  else if (unitRank && unitRank <= 5 && best !== e) lead = `大流量档很划算：「${best.name}」每 GB 约 ${unit!.toFixed(3)} 元，全榜第 ${unitRank} 低`;
  else if (annRank && annRank <= 6) lead = `年付小包 ${f(ann.price)} 元一年，全榜第 ${annRank} 便宜`;
  else if ((e.gb ?? 0) >= 150) lead = `入门档就给 ${eg}，${f(e.price)} 元月付`;
  else if (lifes.length >= 3) lead = `不限时流量包有 ${lifes.length} 档可选，适合不想按月续费的人`;
  else if (m.length >= 5) lead = `月付分 ${m.length} 档，从 ${f(e.price)} 元到 ${f(top.price)} 元，档位分得细`;
  else lead = `月付入门价 ${f(e.price)} 元，在 ${n} 家里排第 ${entryRank} 低${e.gb ? `；入门档 ${eg}，每 GB 约 ${(e.price / e.gb).toFixed(3)} 元` : ''}${ann ? `，另有折合约 ${f(ann.perMonth!)} 元/月的年付小包` : ''}`;
  const tail = [
    lead.includes(`${f(e.price)} 元`) && lead.includes(eg) ? '' : `入门档 ${f(e.price)} 元/月 · ${eg}`,
    line ? `资料标注 ${line.replace('BGP+ 专线', 'BGP 加专线')}` : '',
    year ? `${year} 年开业` : '',
  ].filter(Boolean).join('，');
  const summary = `${lead}${tail ? '；' + tail : ''}。`;

  // —— 适合 / 不适合 ——
  const fits = [
    e.price <= 16 ? `想按月付、预算在 ${Math.ceil(e.price)} 元上下的人` : (e.gb ?? 0) >= 150 ? `每月要用 ${eg} 左右、想按月付（${f(e.price)} 元）的人` : e.gb ? `每月用 ${eg} 上下、想按月付（${f(e.price)} 元）的人` : '想按月付、不介意先问清入门档流量的人',
    best && best !== e && unitRank <= 8 ? `流量用得很多、愿意买「${best.name}」这类大档的人` : '',
    lifes.length ? `想买不限时流量包留作备用的人（${f(lifes[lifes.length - 1].price > lifes[0].price ? Math.min(...lifes.map((x) => x.price)) : lifes[0].price)} 元起）` : '',
    ann && ann.perMonth! < 9 ? `用量小、能接受年付（折合约 ${f(ann.perMonth!)} 元/月）的人` : '',
  ].filter(Boolean).slice(0, 2);
  const nots = [
    `月预算低于 ${f(e.price)} 元的人（${a.name}最便宜的月付档就是这个价）`,
    (e.gb ?? 999) < 100 ? `每月流量超过 ${eg} 的人（入门档不够用，要买到 ${m[1] ? f(m[1].price) : f(e.price)} 元那一档）` : '',
    year >= 2025 ? `看重运营年限的人（${a.name} ${year} 年才开业）` : !year ? `想先确认开业时间的人（公开资料里查不到${a.name}的开业年份）` : '',
    !line ? `认准专线的人（${a.name}的线路类型没有公开资料）` : '',
    ann && e.gb && ann.gb && ann.gb < e.gb ? `想用年付小包又流量大的人（年付档每月只有 ${ann.flow.replace('/月', '')}）` : '',
  ].filter(Boolean).slice(0, 3);

  // —— 和别家的区别 ——
  const peer = others
    .map((x) => ({ x, p: monthly(x)[0] }))
    .sort((u, v) => Math.abs(u.p.price - e.price) - Math.abs(v.p.price - e.price) || Math.abs((u.p.gb ?? 0) - (e.gb ?? 0)) - Math.abs((v.p.gb ?? 0) - (e.gb ?? 0)))[0];
  const s: string[] = [];
  if (peer) {
    const pg = peer.p.gb, dg = (e.gb ?? 0) - (pg ?? 0), dp = e.price - peer.p.price;
    const cmp = !e.gb || !pg ? '' : dp === 0
      ? (dg === 0 ? '两家入门档价格和流量完全一样' : `价格相同，${a.name}${dg > 0 ? '多' : '少'} ${f(Math.abs(dg))}GB`)
      : `${a.name}${dp > 0 ? '贵' : '便宜'} ${f(Math.abs(dp))} 元${dg === 0 ? '，流量相同' : `，流量${dg > 0 ? '多' : '少'} ${f(Math.abs(dg))}GB`}`;
    s.push(`入门档和${a.name}最接近的是${peer.x.name}（${f(peer.p.price)} 元/月 · ${pg ? f(pg) + 'GB' : '流量未标明'}）${cmp ? '：' + cmp : ''}。`);
  }
  const yr = e.others.find((o) => /^年付/.test(o));
  if (yr) {
    const y = parseFloat(yr.replace(/[^\d.]/g, '')), save = e.price * 12 - y;
    if (save > 0) s.push(`${a.name}的入门档按年付是 ${f(y)} 元，比连付 12 个月省 ${f(save)} 元（约 ${Math.round((save / (e.price * 12)) * 100)}%）。`);
  }
  if (best && best !== e) s.push(`流量用得多的话，它每 GB 最便宜的是「${best.name}」：${f(best.price)} 元/月、${best.flow}，约 ${unit!.toFixed(3)} 元/GB，在全榜月付单价里排第 ${unitRank}。`);
  else if (best) s.push(`它的入门档就是自己每 GB 最便宜的一档（约 ${unit!.toFixed(3)} 元/GB），往上买大档并不更划算。`);
  if (ann) s.push(`${a.name}的年付小包「${ann.name}」${f(ann.price)} 元一年、${ann.flow}，折合约 ${f(ann.perMonth!)} 元/月${e.gb && ann.gb ? `，流量比月付入门档${ann.gb < e.gb ? '少' : '多'} ${f(Math.abs(e.gb - ann.gb))}GB` : ''}。`);
  if (lifes.length && unit) s.push(`${a.name}的不限时流量包有 ${lifes.length} 档，最划算的一档约 ${(lifes[0].price / lifes[0].gb!).toFixed(2)} 元/GB，是它月付最低单价的 ${Math.round(lifes[0].price / lifes[0].gb! / unit)} 倍左右。`);

  return { summary, fit: fits.join('；'), notFor: nots.join('；'), story: s.join('') };
}
