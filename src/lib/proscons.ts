// 首页卡片上的「优点 / 不足」：每一条都由资料算出来，对应得上卡片里的数字。
// 价格看套餐表，速度看本站测速截图读数，其余看品牌或第三方资料；查不到的写进不足。
import type { Airport } from '../data/airports';
import { SPEEDREAD } from '../data/speedread';
import { FOUND } from '../data/found';
import { fmt } from './rankings';

const range = (s?: string) => { const m = (s ?? '').match(/(\d+)–(\d+)\s*MB/); return m ? [Number(m[1]), Number(m[2])] : null; };
const head = (s?: string) => (s ?? '').split('，')[0].replace(/^最大 /, '');

export function prosCons(a: Airport) {
  const pros: string[] = [], cons: string[] = [];
  const P = a.plans;
  const yr = P.filter((x) => x.type === '年付').sort((x, y) => x.price - y.price)[0];
  const mo = P.filter((x) => x.type === '月付').sort((x, y) => x.price - y.price)[0];
  const unit = P.filter((x) => x.type === '月付' && x.gb).sort((x, y) => x.price / x.gb! - y.price / y.gb!)[0];
  const life = P.filter((x) => x.type === '不限时').sort((x, y) => x.price - y.price);
  const sr = SPEEDREAD[a.slug];
  const year = parseInt(a.founded) || 0;

  // 速度：只说截图上的读数
  if (sr) {
    const hk = sr.regs.find((g) => g.r === '香港'), us = sr.regs.find((g) => g.r === '美国'), jp = sr.regs.find((g) => g.r === '日本');
    if (hk) pros.push(`测速截图里香港节点延迟 ${head(hk.rtt)}、速度 ${head(hk.spd)}`);
    const u = range(us?.spd), j = range(jp?.spd), big = sr.kind === 'vless9';
    if (u && u[0] >= (big ? 100 : 40)) pros.push(`美国节点也有 ${head(us!.spd)}，常用美国服务不受影响`);
    else if (u && u[1] <= (big ? 60 : 34)) cons.push(`美国节点慢，截图里只有 ${head(us!.spd).replace(/^多数 /, '')}`);
    if (j && j[0] >= (big ? 200 : 60)) pros.push(`日本节点 ${head(jp!.spd)}`);
    else if (j && j[1] - j[0] >= (big ? 120 : 40)) cons.push(`日本节点之间差距大（${head(jp!.spd)}）`);
  }
  const cw = FOUND[a.slug]?.speed;
  if (!sr && cw) pros.push(`第三方同环境测速（ClashWiki，${cw.date}）：节点可用率 ${cw.avail}，香港 ${cw.hk.split(' / ')[0]}Mbps、美国 ${cw.us.split(' / ')[0]}Mbps`);
  const gr = FOUND[a.slug]?.gr;
  if (!sr && !cw && gr) pros.push(`第三方持续监测（GateRank，观察 ${gr.days} 天）：30 天可用率 ${gr.avail}，下载 ${gr.down}`);
  const un = FOUND[a.slug]?.unlock?.[0];
  if (un) pros.push(`${un.src}标注可用：${un.list.split('、').slice(0, 4).join('、')}等`);
  // 价格
  if (yr && yr.price <= 90) pros.push(`年付只要 ¥${fmt(yr.price)}，${yr.flow}`);
  if (mo && mo.price <= 20) pros.push(`月付 ¥${fmt(mo.price)} 起，${mo.flow}，不用押一年`);
  if (unit && unit.price / unit.gb! <= 0.125) pros.push(`大流量划算：¥${fmt(unit.price)}/月 ${unit.flow}，每 GB 约 ¥${(unit.price / unit.gb!).toFixed(2)}`);
  if (life.length) pros.push(`有 ${life.length} 档不限时流量包，¥${fmt(life[0].price)}/${life[0].flow} 起，流量不过期`);
  // 线路、节点、客户端
  if (/IEPL|IPLC/.test(a.lines)) pros.push(`资料标注 ${a.lines.match(/IEPL|IPLC/)![0]} 专线${/未提供/.test(a.protocols) ? '' : `，${a.protocols.replace(/（.*?）/g, '')} 协议`}`);
  if (a.nodes) {
    const n = a.nodes.regions.split('、').length;
    if (n >= 10) pros.push(`${a.nodes.count}，覆盖 ${n} 个地区`);
    if (/1x/.test(a.nodes.rate) && /不限/.test(a.nodes.devices)) pros.push('全节点 1 倍流量，不限设备数');
  }
  if (/自研|专属/.test(a.clientNote ?? '')) pros.push('有自研客户端，下载登录就能用');
  if (year && year <= 2023) pros.push(`${year} 年开业，已经运营 ${2026 - year} 年`);
  if (a.coupon && /\d 折/.test(a.coupon.note)) pros.push(`优惠码 ${a.coupon.code}：${a.coupon.note}`);

  // 不足
  if (mo && mo.price >= 25) cons.push(`月付起步 ¥${fmt(mo.price)}，比 20 元以内的那几家贵`);
  if (yr && yr.gb && yr.gb <= 45) cons.push(`年付包每月只有 ${yr.flow.replace('/月', '')}，看视频不够`);
  if (!life.length) cons.push('没有不限时流量包');
  if (year >= 2025) cons.push(`${year} 年才开业，运营记录短，只建议月付`);
  if (!year) cons.push('开业年份查不到');
  if (!sr) cons.push(cw || gr ? '本站没有它的测速截图，只有第三方的测速或监测' : '本站还没有它的测速截图，也没查到第三方测速');
  if (/未提供/.test(a.lines)) cons.push('线路类型没查到公开说明');
  else if (/未提供/.test(a.protocols)) cons.push('资料没写明用的是什么协议');

  return { pros: pros.slice(0, 5), cons: cons.slice(0, 2) };
}
