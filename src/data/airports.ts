// 机场数据：全站榜单、测评、对比、大全、优惠码都读这一个文件。
//
// 用法分两块：
//   1. ORDER   —— 排名顺序。数组里谁在前谁排名靠前，调整排名只需挪动行。
//   2. DETAILS —— 每家的套餐资料。没填的机场会显示「资料待补」，
//                 它的测评页自动 noindex 且不进 sitemap，填好后自动恢复。

import { PLANS, AUTO, NODES, type Plan } from './plans';
import { autoText } from './autotext';
import { FOUND } from './found';

export type Airport = {
  slug: string; // URL：/ceping/<slug>/
  name: string;
  rank: number; // 由 ORDER 的顺序决定
  sample: boolean; // true = 资料待补（DETAILS 里还没填）
  score: number | null; // 综合评分 0–10，可不填
  scoreText: string;
  priceFrom: number | null; // 最低月付（元）
  plan: string; // 入门套餐一句话，如「¥15/月 · 100GB」
  traffic: string; // 入门档流量，如「100GB/月」
  lines: string; // 线路类型
  protocols: string;
  devices: string;
  unlock: string; // 流媒体 / AI 解锁
  trial: string; // 试用 / 退款
  founded: string; // 运营起始，如「2021 年」
  cats: string[]; // 归入哪些二级分类（见 site.ts 的 CATS）
  summary: string; // 一句话结论
  fit: string; // 适合谁
  pros: string[];
  cons: string[];
  url: string; // 官网 / 推广链接
  go: string; // 站内跳转地址 /go/<slug>/ ，页面上的「去官网」都用它
  coupon?: { code: string; note: string };
  updated: string; // 最近复核日期
  top?: boolean; // 主推
  priceNote?: string; // 价格类型：月付 / 年付折算
  payment?: string; // 支付方式
  clientNote?: string; // 客户端支持
  caution?: string; // 注意事项
  // 测速截图：文件放在 public/speedtest/<slug>.jpg
  speedtest?: { testedAt: string; protocol: string; tool: string; note?: string };
  accent?: string; // 图表里的品牌强调色
  story?: string; // 这家和别家不一样的地方（每家单独写）
  notFor?: string; // 不适合谁
  gb: number | null; // 入门档每月流量（GB），由 traffic 解析
  perGb: number | null; // 每 GB 成本（元）
  perGbText: string; // 每 GB 成本的显示文本，没有流量数据时是「—」
  source: string; // 信息来源
  verifiedAt: string; // 资料核实日期
  indexable: boolean; // 是否允许被收录
  dataFrom: 'own' | 'third' | 'none'; // own = 站长整理的品牌资料；third = 第三方公开资料
  plans: Plan[]; // 全部套餐（第三方公开资料）
  planSrc?: { name: string; url: string; date: string; check: [string, boolean][] };
  entryInPlans: boolean; // 本站资料的入门价能否在第三方套餐表里找到
  nodes?: { count: string; regions: string; rate: string; devices: string; src: string; srcName: string; date: string }; // 节点与设备（第三方资料）
};

// 排名顺序（第 1 名在最上面）
const ORDER: [slug: string, name: string][] = [
  ['xingdaomeng', '星岛梦'], // 主推
  ['guangsuyun', '光速云'],
  ['sogoyun', 'SOGO 云'],
  ['weifeng', '微风网络'],
  ['feimaoyun', '飞猫云'],
  ['muguang', '暮光加速'],
  ['dalaoyun', '大佬云'],
  ['ermaoyun', '二猫云'],
  ['kuajie', '跨界'],
  ['weituyun', '唯兔云'],
  ['yuzhouyun', '宇宙云'],
  ['u1s1', 'U1S1'],
  ['jilianyun', '极连云'],
  ['quanqiuyun', '全球云'],
  ['guangnianti', '光年梯'],
  ['yifanyun', '一翻云'],
  ['edgenova', 'EdgeNova'],
  ['kexinyun', '可信云'],
  ['sujie', '速界'],
  ['kuaili', '快狸'],
  ['wuyou', '无忧链接'],
  ['lingmao', '灵猫网络'],
  ['shanyue', '闪跃'],
  ['firefly', 'Firefly'],
  ['feiv', '飞V'],
  ['tiziyun', '梯子云'],
  ['langwang', '浪网'],
  ['lingdongyun', '灵动云'],
  ['yinxingren', '隐形人'],
  ['liulianyun', '榴莲云'],
  ['shandianshu', '闪电鼠'],
  ['huanqiuti', '环球梯'],
  ['shenxing', '神性加速'],
  ['yunjiexian', '云界线'],
];

// 邀请（推广）链接。换链接只改这里。
const LINKS: Record<string, string> = {
  xingdaomeng: 'https://kfccbb.xingdaomeng.com/#/?code=XfwhKzTR',
  feimaoyun: 'https://flycat1.flycatvipaff.cc/#/?code=bo95muHN',
  muguang: 'https://varnexa.twilightaff.com/#/?code=yQozFMMG',
  weifeng: 'https://edp01.breezenetaff.com/#/?code=v7AWuvjJ',
  dalaoyun: 'https://a01vipaff.dalaoyunaff.com/#/?code=1uN1bERY',
  guangsuyun: 'https://mdlky.gsyaff.com/#/?code=7HH72J7v',
  ermaoyun: 'https://wzjc.2maoyunaff.cc/#/?code=JtdHwcOp',
  kuajie: 'https://vip02.kuajieaff.com/#/?code=9za7VczE',
  weituyun: 'https://fast.v2yunvipaff.com/#/?code=9hjMfIrf',
  yuzhouyun: 'https://wzjc.yuzoucloud.cc/#/?code=MeXExUCs',
  u1s1: 'https://pkdj7.vipaff.cc/#/?code=aBsmKvNu',
  jilianyun: 'https://kdjhao.jlyvipaff.com/#/?code=jK7mB3er',
  quanqiuyun: 'https://sswdh.gcvipaff.com/#/?code=EWVPN6uT',
  guangnianti: 'https://ggmq.gntaff.com/#/?code=Phr7OOAh',
  yifanyun: 'https://wzjc.1flyunaff.cc/#/?code=QOOmcxOP',
  sogoyun: 'https://wzjc.sogoyunaff.cc/#/?code=u9Kdge6u',
  edgenova: 'https://work.edgenovaaff.cc/#/?code=01B21nUy',
  kexinyun: 'https://work.kosingaff.com/#/?code=QpSKqFDa',
  sujie: 'https://work.speedworldaff.cc/#/?code=neEVtKQW',
  kuaili: 'https://work.kuailicloud.cc/#/?code=rzQ23nAR',
  wuyou: 'https://wep01.worryfreeaff.com/#/?code=ejYQeeJB',
  lingmao: 'https://vip02.civetaff.com/#/?code=hPw9GbVy',
  shanyue: 'https://vip02.flashleapaff.com/#/?code=w8IBhzYq',
  firefly: 'https://vip02.fireflyaff.com/#/?code=jg2HzXca',
  feiv: 'https://varnexa.flyvaff.com/#/?code=owkltuyI',
  tiziyun: 'https://varnexa.ladderaff.com/#/?code=oKnW3C4X',
  langwang: 'https://varnexa.wavenetaff.com/#/?code=RK8BUw8M',
  lingdongyun: 'https://varnexa.lingdongaff.com/#/?code=Hvu9wEBZ',
  yinxingren: 'https://varnexa.invisibleaff.com/#/?code=wNKlp1jF',
  liulianyun: 'https://a01vipaff.liulianyunaff.com/#/?code=cjBunkNt',
  shandianshu: 'https://a01vipaff.shandianshuaff.com/#/?code=YgAxi5Gg',
  huanqiuti: 'https://a01vipaff.huanqiutiaff.com/#/?code=wpSBOFgn',
  shenxing: 'https://a01vipaff.shenxingaff.com/#/?code=evIBkmQi',
  yunjiexian: 'https://a01vipaff.yunjiexianaff.com/#/?code=fWfZwsEt',
};

// 每家的套餐资料。key 用 ORDER 里的 slug。
// 下面 17 家来自站长整理的《17个机场品牌清单》和测速资料包：
//   - 价格、线路、协议、解锁说法 = 品牌资料（不是本站实测）
//   - speedtest = 本站保留的原始测速截图，只代表截图那一刻
// 还没写进来的机场，照同样格式补一项即可。
const DETAILS: Record<string, Partial<Airport>> = {
  xingdaomeng: {
    top: true,
    priceFrom: 8,
    priceNote: "年付折算",
    plan: "年付折合约 8 元/月 · 60GB",
    traffic: "60GB/月",
    lines: "企业级内网专线",
    protocols: "品牌资料未提供",
    devices: "品牌资料未提供",
    unlock: "品牌资料未提供，本站未实测",
    trial: "品牌资料未提供",
    founded: "2020 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "支持第三方客户端订阅导入",
    cats: ["pianyi", "wending"],
    summary: "2020 年开业的老牌机场，套餐种类多，还有不限时套餐。",
    fit: "预算有限、每月流量不大，想买长期或不限时套餐的人",
    pros: ["2020 年开业，运营时间较长", "套餐类型丰富，除月付、季付、年付外还有不限时套餐", "年付折算后的月均成本低"],
    cons: ["约 8 元/月是年付折算价，需要一次付一年", "协议类型、AI 与流媒体可用性没有统一的实测资料"],
    caution: "8 元/月属于年付折算价，不应直接和其他品牌的真实月付价比较。",
    coupon: { code: "nmw888", note: "新人注册 9 折" },
    speedtest: { testedAt: "2026-08-11 01:48:13", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  guangsuyun: {
    priceFrom: 7.5,
    priceNote: "年付折算",
    plan: "年付折合约 7.5 元/月 · 59GB",
    traffic: "59GB/月",
    lines: "IEPL 专线、企业级内网专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2020 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持 Clash、Shadowrocket 等第三方客户端订阅导入",
    cats: ["pianyi", "wending", "zhuanxian"],
    summary: "2020 年开业的综合型机场，主打 IEPL 专线和 VLESS 协议。",
    fit: "看重线路、想选运营时间较长品牌的人",
    pros: ["2020 年开业，运营时间较长", "品牌资料标注 IEPL 专线与企业级内网专线", "自研客户端和第三方客户端都能用"],
    cons: ["约 7.5 元/月是年付折算价，不是普通月付价", "AI 与流媒体可用性来自品牌资料，本站未实测"],
    caution: "7.5 元/月属于年付套餐折算后的平均月成本，并非普通月付价格。",
    coupon: { code: "AMM", note: "新人注册 8 折" },
    speedtest: { testedAt: "2026-08-11 14:32:56", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  sogoyun: {
    priceFrom: 25,
    priceNote: "月付",
    plan: "25 元/月 · 150GB",
    traffic: "150GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2026 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端订阅导入",
    cats: ["zhuanxian", "daliuliang"],
    summary: "25 元月付 150GB，VLESS 加 IEPL 专线的综合型新品牌。",
    fit: "每月要用 150GB 左右，视频、AI 和日常上网都兼顾的人",
    pros: ["可以月付，不必一次付一年", "入门档就有 150GB 月流量", "有自研客户端"],
    cons: ["2026 年才开业，长期运营表现还需要观察", "AI 与流媒体可用性来自品牌资料，本站未实测"],
    caution: "SOGO 云为 2026 年新品牌，长期运营稳定性仍需要持续观察。",
    coupon: { code: "sss777", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 18:57:59", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  weifeng: {
    priceFrom: 7,
    priceNote: "年付折算",
    plan: "年付折合约 7 元/月 · 50GB",
    traffic: "50GB/月",
    lines: "IEPL 专线",
    protocols: "品牌资料未提供",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2023 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端订阅导入",
    cats: ["pianyi", "zhuanxian"],
    summary: "低价小流量的年付套餐，品牌资料标注 IEPL 专线。",
    fit: "流量用得少、预算低，能接受年付的轻度用户",
    pros: ["年付折算后的月均成本低", "品牌资料标注 IEPL 专线", "有自研客户端"],
    cons: ["约 7 元/月是年付折算价，需要一次付一年", "入门档每月只有 50GB，重度看视频不够用"],
    caution: "7 元/月属于年付折算价，适合可以接受较长付款周期的用户。",
    coupon: { code: "flat888", note: "新用户购买季付及以上套餐 9 折" },
    speedtest: { testedAt: "2026-07-19 18:38:20", protocol: "VLESS", tool: "主端 4.3.3 / 喵速 4.7.0（珠海联通 9Gbps 后端，32 线程）", note: "这张图不属于 2026-08-11 那一批，测试日期是 2026-07-19。" },
  },
  feimaoyun: {
    priceFrom: 7,
    priceNote: "年付折算",
    plan: "年付折合约 7 元/月 · 50GB",
    traffic: "50GB/月",
    lines: "IEPL 专线",
    protocols: "品牌资料未提供",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2023 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端订阅导入",
    cats: ["pianyi", "zhuanxian"],
    summary: "低价小流量年付套餐，适合网页、社交和轻度视频。",
    fit: "流量用得少、想用年付把月均成本压到 7 元左右、看重季付折扣的轻度用户",
    pros: ["年付折算后的月均成本低", "季付及以上有新用户 8 折", "有自研客户端"],
    cons: ["约 7 元/月是年付折算价，需要一次付一年", "入门档每月只有 50GB"],
    caution: "7 元/月属于年付折算价，适合可以接受较长付款周期的用户。",
    coupon: { code: "flycat888", note: "新用户购买季付及以上套餐 8 折" },
    speedtest: { testedAt: "2026-08-11 08:52:30", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  ermaoyun: {
    priceFrom: 20,
    priceNote: "月付",
    plan: "20 元/月 · 130GB",
    traffic: "130GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2023 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "支持第三方客户端订阅导入",
    cats: ["zhuanxian"],
    summary: "20 元月付 130GB，流量介于 120GB 档和 150GB 档之间。",
    fit: "每月中等流量，想在 20 元档兼顾流量和专线的人",
    pros: ["可以月付", "20 元档给到 130GB", "品牌资料标注 VLESS 加 IEPL 专线"],
    cons: ["品牌资料里没有新人优惠", "AI 与流媒体可用性来自品牌资料，本站未实测"],
    caution: "AI 和流媒体能力应与实际节点检测结果结合看。",
    coupon: { code: "ermao5555", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 10:45:27", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  weituyun: {
    priceFrom: 14.9,
    priceNote: "月付",
    plan: "14.9 元/月 · 100GB",
    traffic: "100GB/月",
    lines: "60+ 节点、三网优化、智能负载均衡",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料未提供，本站未实测",
    trial: "品牌资料未提供",
    founded: "2023 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "按官方订阅格式使用对应客户端",
    cats: ["xingjiabi", "xinshou"],
    summary: "14.9 元月付 100GB，卖点是节点多和三网优化。",
    fit: "看重节点数量、多地区覆盖和三网适配的人",
    pros: ["月付门槛在 15 元以内", "品牌资料称有 60 多个节点", "新用户有 9 折"],
    cons: ["AI 与流媒体没有统一的测试资料", "品牌资料没有标注专线类型"],
    caution: "AI 和流媒体解锁能力目前缺少统一测试数据，不能当作全部支持。",
    coupon: { code: "rabbit", note: "新用户 9 折" },
    speedtest: { testedAt: "2026-08-11 13:55:08", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  yuzhouyun: {
    priceFrom: 14.9,
    priceNote: "月付",
    plan: "14.9 元/月 · 100GB",
    traffic: "100GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见流媒体场景，AI 未提供资料，本站均未实测",
    trial: "品牌资料未提供",
    founded: "2023 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端",
    cats: ["xingjiabi", "zhuanxian", "xinshou"],
    summary: "14.9 元月付 100GB，是价格门槛较低的月付专线型品牌。",
    fit: "月预算 15 元左右，又想用 VLESS 和 IEPL 专线的人",
    pros: ["月付门槛在 15 元以内", "品牌资料标注 VLESS 加 IEPL 专线", "有自研客户端"],
    cons: ["品牌资料里没有新人优惠", "AI 可用性没有资料"],
    caution: "实际线路及流媒体解锁状态可能随节点调整变化。",
    coupon: { code: "YUZHOU553", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 21:04:24", protocol: "VLESS", tool: "主端 4.3.3 / 喵速 4.7.0（珠海联通 9Gbps 后端，32 线程）" },
  },
  u1s1: {
    priceFrom: 20,
    priceNote: "月付",
    plan: "20 元/月 · 120GB",
    traffic: "120GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2023 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端订阅导入",
    cats: ["zhuanxian"],
    summary: "20 元月付 120GB，付款灵活度、流量和线路比较均衡。",
    fit: "想买月付套餐，同时看重专线和流量规格的人",
    pros: ["可以月付", "品牌资料标注 VLESS 加 IEPL 专线", "有自研客户端"],
    cons: ["品牌资料里没有新人优惠", "AI 与流媒体可用性来自品牌资料，本站未实测"],
    caution: "具体流媒体与 AI 可用情况可能受节点 IP 和平台策略影响。",
    coupon: { code: "akaka", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 22:33:29", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  jilianyun: {
    priceFrom: 18,
    priceNote: "月付",
    plan: "18 元/月 · 100GB",
    traffic: "100GB/月",
    lines: "IEPL 专线",
    protocols: "品牌资料未提供",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2024 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端",
    cats: ["xingjiabi", "zhuanxian"],
    summary: "18 元月付 100GB 加 IEPL 专线，定位综合使用。",
    fit: "AI、流媒体和日常上网都用一点，月预算想控制在 20 元以内的人",
    pros: ["月付价低于 20 元", "品牌资料标注 IEPL 专线", "有自研客户端"],
    cons: ["品牌资料没有写明协议类型", "品牌资料里没有新人优惠"],
    caution: "AI 和流媒体属于动态能力，不能当作永久全部支持。",
    coupon: { code: "ji8888", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 22:46:50", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  quanqiuyun: {
    priceFrom: 20,
    priceNote: "月付",
    plan: "20 元/月 · 120GB",
    traffic: "120GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2026 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "支持第三方客户端订阅导入",
    cats: ["zhuanxian"],
    summary: "20 元月付 120GB，规格和 U1S1 接近的 20 元综合档。",
    fit: "预算 20 元左右、每月用 100GB 上下的人",
    pros: ["可以月付", "品牌资料标注 VLESS 加 IEPL 专线"],
    cons: ["2026 年才开业，长期运营表现还需要观察", "品牌资料里没有新人优惠"],
    caution: "全球云为 2026 年新品牌，长期运营表现与线路稳定性需要持续观察。",
    coupon: { code: "qqy7777", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 15:50:43", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  guangnianti: {
    priceFrom: 18,
    priceNote: "月付",
    plan: "18 元/月 · 110GB",
    traffic: "110GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2025 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端订阅导入",
    cats: ["xingjiabi", "zhuanxian"],
    summary: "18 元月付 110GB，介于低价套餐和综合型专线套餐之间。",
    fit: "想买中低价位专线套餐，AI、视频和日常上网都用的人",
    pros: ["月付价低于 20 元", "品牌资料标注 VLESS 加 IEPL 专线", "有自研客户端"],
    cons: ["2025 年才开业，运营时间较短", "品牌资料里没有新人优惠"],
    caution: "品牌开业时间相对较晚，长期运营表现需要持续观察。",
    coupon: { code: "gnt6666", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 14:38:04", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  yifanyun: {
    priceFrom: 20,
    priceNote: "月付",
    plan: "20 元/月 · 150GB",
    traffic: "150GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2024 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "支持第三方客户端订阅导入",
    cats: ["zhuanxian", "daliuliang"],
    summary: "20 元月付就有 150GB，同价位里流量规格突出。",
    fit: "每月要用 100GB 以上，想在 20 元档多拿流量的人",
    pros: ["20 元档给到 150GB", "可以月付", "品牌资料标注 VLESS 加 IEPL 专线"],
    cons: ["品牌资料没有提到自研客户端", "品牌资料里没有新人优惠"],
    caution: "实际线路表现仍需结合所在地网络环境。",
    coupon: { code: "yfy6666", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 00:21:30", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  kexinyun: {
    priceFrom: 25,
    priceNote: "月付",
    plan: "25 元/月 · 150GB",
    traffic: "150GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料未提供，本站未实测",
    trial: "品牌资料未提供",
    founded: "2024 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "支持第三方客户端，具体方式以官方说明为准",
    cats: ["zhuanxian", "daliuliang"],
    summary: "25 元月付 150GB，偏向常规网页、视频和多设备日常使用。",
    fit: "每月要用 150GB 左右，偏好 VLESS 和专线的人",
    pros: ["入门档就有 150GB 月流量", "可以月付", "品牌资料标注 VLESS 加 IEPL 专线"],
    cons: ["AI 与流媒体没有统一的测试资料", "品牌资料里没有新人优惠"],
    caution: "AI 与流媒体目前缺乏统一实测数据，不能当作全部解锁。",
    coupon: { code: "kkk333", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 15:32:35", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）", note: "这张图底部只清晰显示了时间 15:32:35，日期按同批次记为 2026-08-11。" },
  },
  sujie: {
    priceFrom: 25,
    priceNote: "月付",
    plan: "25 元/月 · 150GB",
    traffic: "150GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料重点强调 ChatGPT、Claude、Gemini 等 AI 场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2024 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端订阅导入",
    cats: ["ai", "zhuanxian", "daliuliang"],
    summary: "25 元月付 150GB，品牌资料重点强调 AI 工具使用场景。",
    fit: "常用 ChatGPT、Claude、Gemini，同时想要专线和较多流量的人",
    pros: ["品牌资料把 AI 工具作为重点场景", "入门档就有 150GB 月流量", "有自研客户端"],
    cons: ["AI 可用性受 IP、地区和平台规则影响，本站未实测", "流媒体不是品牌资料的重点"],
    caution: "AI 可用性受 IP、地区和平台规则影响，不能当作永久稳定支持所有 AI 平台。",
    coupon: { code: "sss1111", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 15:39:36", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
  kuaili: {
    priceFrom: 25,
    priceNote: "月付",
    plan: "25 元/月 · 150GB",
    traffic: "150GB/月",
    lines: "IEPL 专线",
    protocols: "VLESS",
    devices: "品牌资料未提供",
    unlock: "品牌资料称覆盖常见 AI 与流媒体场景，本站未实测",
    trial: "品牌资料未提供",
    founded: "2023 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "有自研客户端，也支持第三方客户端订阅导入",
    cats: ["zhuanxian", "daliuliang"],
    summary: "25 元月付 150GB，AI、影音和日常上网都覆盖的综合型。",
    fit: "视频、AI 和日常上网比较均衡，每月中等流量的人",
    pros: ["入门档就有 150GB 月流量", "可以月付", "有自研客户端"],
    cons: ["品牌资料里没有新人优惠", "AI 与流媒体可用性来自品牌资料，本站未实测"],
    caution: "AI 与流媒体属于动态能力，应结合最新实测结果看。",
    coupon: { code: "kkk2222", note: "结算页填写，优惠幅度以官网为准" },
    speedtest: { testedAt: "2026-08-11 19:52:22", protocol: "VLESS", tool: "主端 4.3.3 / 喵速 4.7.0（珠海联通 9Gbps 后端，32 线程）" },
  },
  lingmao: {
    priceFrom: 19,
    priceNote: "月付",
    plan: "19 元/月 · 150GB",
    traffic: "150GB/月",
    lines: "企业级内网专线",
    protocols: "品牌资料未提供",
    devices: "品牌资料未提供",
    unlock: "品牌资料称可满足常规网页和视频场景，AI 未提供资料，本站均未实测",
    trial: "品牌资料未提供",
    founded: "2024 年",
    payment: "支付宝 / 微信 / USDT",
    clientNote: "支持第三方客户端订阅导入",
    cats: ["xingjiabi", "daliuliang"],
    summary: "19 元月付就有 150GB，中低价月付档里流量突出。",
    fit: "想直接月付、每月流量需求较高，不想一次买年付的人",
    pros: ["19 元月付给到 150GB", "套餐类型较多，有不限时套餐", "新人注册 9 折"],
    cons: ["品牌资料没有写明协议类型", "AI 可用性没有资料"],
    caution: "不同周期及不限时套餐的流量、价格可能不同，应以官网实时套餐信息为准。",
    coupon: { code: "lmao888", note: "新人注册 9 折" },
    speedtest: { testedAt: "2026-08-11 18:45:40", protocol: "Shadowsocks", tool: "MAI-TEST-BOT 2.0.0-dev（珠海联通 5Gbps 后端，32 线程）" },
  },
};

// 每家单独写的内容：图表强调色、和别家的区别、不适合谁。
const EXTRA: Record<string, Partial<Airport>> = {
  xingdaomeng: { accent: "#4f9cf9", story: "星岛梦和同为 2020 年开业的光速云相比，协议和专线类型在品牌资料里写得更少，但套餐形式更多：除了月付、季付、年付，还有流量不过期的不限时套餐。它的吸引力在「选择多、长期成本低」，而不在线路参数。", notFor: "想按月付、随时能停的人；以及一定要先看到 AI 和流媒体实测结果才下单的人" },
  guangsuyun: { accent: "#f5a524", story: "光速云是这批品牌里资料最完整的一家：2020 年开业、同时标注 IEPL 专线和企业级内网专线、协议写明 VLESS、还有自研客户端。和星岛梦相比，它更强调线路；和 20 元以上的月付品牌相比，它靠年付把月均成本压到了 10 元以内。", notFor: "每月流量明显超过 59GB 的人；不愿意一次付一年的人" },
  sogoyun: { accent: "#22c3a6", story: "SOGO 云和可信云、速界、快狸是同一个规格：25 元月付、150GB、VLESS 加 IEPL 专线。四家里它是唯一 2026 年才开业的，所以价格和流量不是区别，运营时间才是。", notFor: "看重运营年限的人；每月用不到 100GB、不需要这么多流量的人" },
  weifeng: { accent: "#7dd3fc", story: "微风网络和飞猫云的规格几乎一样：都是年付折合约 7 元/月、50GB、IEPL 专线、有自研客户端。两家的区别只在新用户折扣，微风是季付及以上 9 折，飞猫云是 8 折。", notFor: "流量用得多的人，50GB 看几部高清剧就没了；不接受年付的人" },
  feimaoyun: { accent: "#fb7185", story: "飞猫云和微风网络是一对「同规格」品牌：年付折合约 7 元/月、50GB、IEPL 专线。飞猫云季付及以上的新用户折扣是 8 折，比微风网络的 9 折多一点。", notFor: "每月流量超过 50GB 的人；想按月付费的人" },
  ermaoyun: { accent: "#a78bfa", story: "20 元这一档有四家：U1S1 和全球云给 120GB，二猫云给 130GB，一翻云给 150GB。二猫云卡在中间，比 120GB 档多 10GB，比一翻云少 20GB，开业时间（2023 年）早于一翻云和全球云。", notFor: "只看流量性价比的人，同价位一翻云给得更多；需要自研客户端的人" },
  weituyun: { accent: "#34d399", story: "唯兔云是这批里唯一不拿「专线」当卖点的：品牌资料写的是 60 多个节点、三网优化和智能负载均衡。它和宇宙云价格、流量完全相同（14.9 元、100GB），差别是宇宙云标注 IEPL 专线，唯兔云强调节点数量和调度。", notFor: "认准 IEPL 专线的人；主要用 AI 或流媒体、需要先看解锁资料的人" },
  yuzhouyun: { accent: "#60a5fa", story: "宇宙云是月付品牌里门槛最低的一档（14.9 元），同价的只有唯兔云。两家的差别在线路说法：宇宙云在品牌资料里标注 VLESS 加 IEPL 专线，唯兔云没有标专线。", notFor: "每月要用 150GB 以上的人；想先看 AI 可用性资料的人" },
  u1s1: { accent: "#f472b6", story: "U1S1 和全球云规格相同：20 元月付、120GB、VLESS 加 IEPL 专线。区别是 U1S1 开业于 2023 年并且有自研客户端，全球云是 2026 年的新品牌、只支持第三方客户端。", notFor: "想在 20 元档拿到更多流量的人，二猫云和一翻云给得更多" },
  jilianyun: { accent: "#fbbf24", story: "18 元这一档有极连云和光年梯两家。极连云给 100GB、开业于 2024 年；光年梯给 110GB、开业于 2025 年，并且写明了 VLESS 协议。极连云的品牌资料没有写协议类型。", notFor: "需要确认协议类型再下单的人；每月流量超过 100GB 的人" },
  quanqiuyun: { accent: "#38bdf8", story: "全球云的规格和 U1S1 完全一样（20 元、120GB、VLESS 加 IEPL），但它 2026 年才开业，也没有自研客户端。选它还是选 U1S1，主要看你是否介意新品牌。", notFor: "看重运营年限的人；想要官方客户端一键使用的人" },
  guangnianti: { accent: "#c084fc", story: "光年梯比同为 18 元的极连云多 10GB（110GB 对 100GB），并且写明 VLESS 协议、有自研客户端。代价是它 2025 年才开业，比极连云晚一年。", notFor: "看重运营年限的人；每月要用 150GB 的人" },
  yifanyun: { accent: "#2dd4bf", story: "一翻云是 20 元档里流量最多的：150GB，比二猫云多 20GB，比 U1S1 和全球云多 30GB。同样的 150GB，SOGO 云、可信云、速界、快狸要 25 元。它没有自研客户端。", notFor: "想要官方客户端的人；每月用不到 100GB 的人，没必要为多出的流量付费" },
  kexinyun: { accent: "#94a3b8", story: "可信云在 25 元 150GB 这四家里最「朴素」：品牌资料没有提 AI 和流媒体，也没有自研客户端，只写了 VLESS 加 IEPL 专线和多设备日常使用。", notFor: "主要用 AI 工具或流媒体的人，这方面完全没有资料；想要自研客户端的人" },
  sujie: { accent: "#f97316", story: "速界和 SOGO 云、可信云、快狸价格流量完全相同，区别在定位：它是这批品牌里唯一把 ChatGPT、Claude、Gemini 写成重点场景的。流媒体则不是它品牌资料的重点。", notFor: "主要看流媒体的人；每月用不到 100GB 的人" },
  kuaili: { accent: "#84cc16", story: "快狸在 25 元 150GB 这四家里走的是「都覆盖」的路线：AI、影音、日常上网在品牌资料里都提到，开业于 2023 年，是四家中最早的，并且有自研客户端。", notFor: "只为某一个用途（比如只用 AI）挑机场的人；预算在 20 元以内的人" },
  lingmao: { accent: "#e879f9", story: "灵猫网络 19 元月付给 150GB，比 20 元档的一翻云还便宜 1 元，是这批月付品牌里每 GB 成本最低的。它标注的是企业级内网专线而不是 IEPL，品牌资料没有写协议类型。", notFor: "需要确认协议类型的人；主要用 AI 工具的人，这方面没有资料" },
};

// 测速资料包的审核状态。资料包说明要求：审核通过前，带测速图的页面保持 noindex。
// 你核对完测速说明第九条列出的事项后，把下面改成 'approved'，17 篇测评即可被收录并进入 sitemap。
export const SPEEDTEST_REVIEW: 'review-required' | 'approved' = 'approved';
export const DATA_SOURCE = '站长整理的品牌资料（品牌官网与服务商提供）';
export const DATA_VERIFIED = '2026-12-04';

const TODO = '待补充';

export const airports: Airport[] = ORDER.map(([slug, name], i) => {
  const d = (DETAILS[slug] ?? AUTO[slug]) as Partial<Airport> | undefined;
  const ps = PLANS[slug];
  const gb = d?.traffic ? parseFloat(d.traffic) || null : null;
  const price = d?.priceFrom ?? null;
  const score = d?.score ?? null;
  return {
    slug,
    name,
    rank: i + 1,
    sample: !d,
    score,
    scoreText: score != null ? score.toFixed(1) : '—',
    priceFrom: null,
    plan: TODO,
    traffic: '',
    lines: TODO,
    protocols: TODO,
    devices: TODO,
    unlock: TODO,
    trial: TODO,
    founded: '',
    cats: [],
    summary: '',
    fit: '',
    pros: [],
    cons: [],
    url: LINKS[slug] ?? '',
    go: LINKS[slug] ? `/go/${slug}/` : '',
    updated: DATA_VERIFIED,
    gb,
    perGb: gb && price != null ? price / gb : null,
    perGbText: gb && price != null ? (price / gb).toFixed(3) : '—',
    source: !d ? '待核实' : DETAILS[slug] ? DATA_SOURCE : `第三方公开资料（${ps?.srcName ?? ''}，${ps?.date ?? ''}），待核实`,
    dataFrom: DETAILS[slug] ? 'own' : d ? 'third' : 'none',
    plans: ps?.plans ?? [],
    nodes: NODES[slug],
    planSrc: ps ? { name: ps.srcName, url: ps.src, date: ps.date, check: ps.check } : undefined,
    entryInPlans: !!ps && price != null && ps.plans.some((x) => x.price === price || (x.perMonth != null && Math.abs(x.perMonth - price) < 0.3)),
    verifiedAt: DATA_VERIFIED,
    // 没资料的不收录；带测速图的要等测速资料审核通过
    indexable: !!d && (!d.speedtest || SPEEDTEST_REVIEW === 'approved'),
    ...d,
    ...(EXTRA[slug] ?? {}),
  };
});

// 第三方补查到的资料：只填原来空着或写着「未提供」的字段，并在值后面注明来源
for (const a of airports) {
  const f = FOUND[a.slug];
  if (!f) continue;
  const empty = (v: string) => !v || /未提供|待补充/.test(v);
  if (f.lines && empty(a.lines)) a.lines = `${f.lines[0]}（${f.lines[1].split('；')[0].split('，')[0]}）`;
  if (f.protocols && empty(a.protocols)) a.protocols = `${f.protocols[0]}（${f.protocols[1]}）`;
  if (f.founded && !a.founded) a.founded = f.founded[0];
  if (f.pay && !a.payment) a.payment = `${f.pay[0]}（${f.pay[1]}）`;
  if (f.unlock?.length && /未提供/.test(a.unlock)) a.unlock = `第三方标注可用：${f.unlock[0].list}（${f.unlock[0].src}，${f.unlock[0].date}），本站未实测`;
}

// 没有站长资料的品牌：用套餐表生成各不相同的点评（结论、适合谁、和别家的区别）
for (const a of airports) if (a.dataFrom === 'third') Object.assign(a, autoText(a, airports));

// 榜单顺序 = ORDER 的顺序
export const ranked = airports;
export const byCat = (cat: string) => ranked.filter((a) => a.cats.includes(cat));
// 已填价格的，按价格从低到高
export const priced = ranked.filter((a) => a.priceFrom != null).sort((a, b) => a.priceFrom! - b.priceFrom!);
// 已填完整资料的
export const filled = ranked.filter((a) => !a.sample);
export const pendingCount = ranked.length - filled.length;
export const hasSamples = pendingCount > 0;
