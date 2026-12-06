// /llms-full.txt ：每家机场的完整文字版资料，方便 AI 引擎直接引用。
import { SITE } from '../site';
import { ranked } from '../data/airports';
import { FACTS } from '../lib/facts';
import { PITCH } from '../data/pitch';
import { FOUND } from '../data/found';
import { SPEEDREAD } from '../data/speedread';
import { scoreOf } from '../lib/scores';
import { expOf } from '../lib/exp';
import { riskOf } from '../lib/risk';
import { prosCons } from '../lib/proscons';
import { fmt } from '../lib/rankings';

const abs = (p: string) => new URL(p, SITE.url).href;
export function GET() {
  const L: string[] = [];
  L.push(`# ${SITE.fullName}：${ranked.length} 家机场完整资料`, '', `数据核对日期：${SITE.updated}。来源说明见 ${abs('/fangfa/')} 。价格以各家官网为准。`, '');
  L.push('## 关键事实', '');
  for (const f of FACTS) L.push(`- ${f.k}：${f.v}`);
  for (const a of ranked) {
    const s = scoreOf(a.slug), e = expOf(a.slug), sr = SPEEDREAD[a.slug], f = FOUND[a.slug], rk = riskOf(a), pc = prosCons(a);
    L.push('', `## ${a.rank}. ${a.name}`, '', (PITCH[a.slug]?.say ?? a.summary).replaceAll('梯子', '机场'), '');
    L.push(`- 测评页：${abs(`/ceping/${a.slug}/`)}`);
    L.push(`- 入门套餐：${a.plan}${a.priceNote ? `（${a.priceNote}）` : ''}`);
    L.push(`- 线路：${a.lines}`, `- 协议：${a.protocols}`, `- 开业时间：${a.founded || '查不到公开资料'}`);
    if (a.payment) L.push(`- 支付方式：${a.payment}`);
    if (f?.byRegion) L.push(`- 分地区节点数：${f.byRegion[0]}（${f.byRegion[1]}）`);
    else if (sr) L.push(`- 分地区节点数：本站测速截图里 ${sr.nodes} 个，${sr.regs.map((x) => `${x.r} ${x.n}`).join('、')}`);
    L.push(`- 数据评分：${s ? s.total.toFixed(1) : '—'}（满分 10，按公开公式计算）；体验参考：${e ? `${e.total.toFixed(1)}（${e.sources.join('、')}的评分均值）` : '暂无'}`);
    L.push(`- 风险等级：${rk.level}。${rk.why}。${rk.advice}。`);
    if (a.plans.length) L.push(`- 全部套餐：${a.plans.map((p) => `${p.name} ${p.type} ¥${fmt(p.price)} ${p.flow}`).join('；')}`);
    if (sr) L.push(`- 本站测速截图（${a.speedtest!.testedAt.slice(0, 10)}）：${sr.say}。${sr.regs.map((x) => `${x.r}延迟 ${x.rtt}、速度 ${x.spd}`).join('；')}`);
    if (f?.speed) L.push(`- 第三方同环境测速（ClashWiki，${f.speed.date}）：节点可用率 ${f.speed.avail}；香港 ${f.speed.hk}，新加坡 ${f.speed.sg}，日本 ${f.speed.jp}，台湾 ${f.speed.tw}，美国 ${f.speed.us}（平均下载 Mbps / 延迟）`);
    if (f?.gr) L.push(`- 第三方持续监测（GateRank，2026-12-05，观察 ${f.gr.days} 天）：30 天可用率 ${f.gr.avail}，中位延迟 ${f.gr.lat}，下载 ${f.gr.down}，请求失败率 ${f.gr.fail}`);
    if (f?.unlock?.length) L.push(`- 解锁标注（第三方，非本站实测）：${f.unlock.map((u) => `${u.list}（${u.src}，${u.date}，${u.how}）`).join('；')}`);
    L.push(`- 优点：${pc.pros.join('；')}`, `- 不足：${pc.cons.length ? pc.cons.join('；') : '目前的资料里没有明显短板'}`);
    L.push(`- 适合：${a.fit}${a.notFor ? `。不太适合：${a.notFor}` : ''}`);
    if (PITCH[a.slug]) L.push(`- 买哪一档：${PITCH[a.slug].pick}`);
  }
  L.push('');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
