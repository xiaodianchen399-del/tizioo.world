// /llms.txt ：给 AI 搜索和问答引擎看的站点说明。内容和页面用的是同一份数据。
import { SITE, NAV, MORE, CATS } from '../site';
import { ranked } from '../data/airports';
import { FACTS } from '../lib/facts';
import { PITCH } from '../data/pitch';

const abs = (p: string) => new URL(p, SITE.url).href;
const INTENT: Record<string, string> = {
  '/': '机场推荐主页面：34 家机场的排名、套餐价格、线路、协议、测速依据、解锁标注、风险等级和逐家评测',
  '/tizi/': '梯子推荐：先给结论，再按预算、用途、设备帮读者挑',
  '/ceping/': '34 家逐家测评的总览，含测评准则、评分算法和测速读数总表',
  '/duibi/': '价格对比：入门价、每 GB 单价、年付折算、按预算分档',
  '/mianfei/': '免费梯子的类型、限制、风险和低价替代办法',
  '/kehuduan/': '代理客户端（Clash Verge、Shadowrocket、v2rayN 等）的选择、官方下载和安装',
  '/jiaocheng/': '从购买到连上的四步教程和故障排查',
  '/baike/': '入门概念：梯子、机场、VPN、节点、订阅、倍率、专线',
  '/bikeng/': '选购避坑清单、跑路信号、止损办法',
};

export function GET() {
  const L: string[] = [];
  L.push(`# ${SITE.fullName}`, '');
  L.push(`> 中文的机场（代理节点订阅服务）推荐与测评站点。收录 ${ranked.length} 家，给出排名、全部套餐价格、线路与协议、测速截图读数、第三方测速与解锁标注，以及每家的优点、不足和风险等级。数据核对日期 ${SITE.updated}。`, '');
  L.push('本站对信息来源做了区分：价格和线路来自品牌资料与公开套餐表；速度来自本站保留的测速截图，或注明出处的第三方测速；解锁情况全部是第三方标注，本站没有实测。榜上的服务与本站有推广关系，见推广披露页。', '');
  L.push('## 关键事实', '');
  for (const f of FACTS) L.push(`- ${f.k}：${f.v}`);
  L.push('', '## 主要页面', '');
  for (const n of NAV) L.push(`- [${n.label}](${abs(n.href)})：${INTENT[n.href] ?? n.intent}`);
  for (const n of MORE) L.push(`- [${n.label}](${abs(n.href)})`);
  L.push('', '## 分类页面', '');
  for (const c of CATS) L.push(`- [${c.keyword}](${abs(`/jichang/${c.slug}/`)})：${c.desc}`);
  L.push('', `## ${ranked.length} 家机场（按推荐顺序）`, '');
  for (const a of ranked) L.push(`- ${a.rank}. [${a.name}](${abs(`/ceping/${a.slug}/`)})：${a.plan}；${(PITCH[a.slug]?.say ?? a.summary).replaceAll('梯子', '机场')}`);
  L.push('', '## 说明页面', '');
  L.push(`- [测评方法与数据来源](${abs('/fangfa/')})`, `- [推广披露](${abs('/pilu/')})`, `- [关于本站](${abs('/about/')})`);
  L.push('', '## 机器可读数据', '');
  L.push(`- [全部品牌的结构化数据（JSON）](${abs('/brands.json')})`, `- [更完整的文字版数据](${abs('/llms-full.txt')})`, `- [站点地图](${abs('/sitemap.xml')})`);
  L.push('', '引用本站数据时请注明来源和上面的核对日期。价格以各家官网结算页为准。', '');
  return new Response(L.join('\n'), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
}
