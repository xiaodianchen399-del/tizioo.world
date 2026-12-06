// 2026-12-05 从第三方网站补查到的资料：线路、协议、开业时间、解锁标注、同环境测速。
// 全部是别的网站的说法或测试结果，不是本站测的；页面上逐条标来源。查不到的继续留空。
//   cw = ClashWiki（clashwiki.wiki/airport）：9 家有同一测试环境（珠海联通 9Gbps、32 线程）的分地区测速和解锁检测。
//        注意：它 7 家的解锁结论文字完全相同，更像统一口径的汇总，不能当成逐家实测的证明。
//   jw = 机场博客（jichangweblog.co/recommend/，数据日期 2026-10-14）：线路、运营年限和「AI 标注」。
//   gr = GateRank（gate-rank.com，数据日期 2026-12-05）：每天自动监测，给出 30 天可用率、中位延迟、下载速率和分地区节点数。
//        它的解锁和支付方式是收录时登记的资料，不是检测结果。飞猫云、宇宙云在它那里失败率 100%、速率接近 0，像是监测订阅失效，不采用。
//   fj = 找机场（findjichang.com）：梯子云、隐形人有一次登录后台记下的节点清单；飞V 有一次单轮测速。
//   vk = VPSKnow（vpsknow.com/airport-recommendations）：有测试日期和一句结论，线路写的是「页面口径」。
export type Found = {
  lines?: [string, string]; // [值, 来源]
  protocols?: [string, string];
  founded?: [string, string];
  regions?: [string, string];
  unlock?: { list: string; src: string; date: string; how: string }[];
  speed?: { date: string; avail: string; hk: string; sg: string; jp: string; tw: string; us: string }; // ClashWiki：下载 Mbps / 延迟 ms
  note?: string; // 第三方的一句结论
  byRegion?: [string, string]; // 分地区节点数 [值, 来源]
  devices?: [string, string];
  client?: [string, string];
  stream?: [string, string]; // 流媒体标注
  more?: string[]; // 第三方测试里的具体记录，一条一句
  pay?: [string, string];
  gr?: { days: string; avail: string; lat: string; down: string; fail: string; score: string; url: string }; // GateRank 持续监测
};
const CW_U = 'Netflix、Disney+、YouTube Premium、ChatGPT、Claude、TikTok';
const cwU = (date: string) => ({ list: CW_U, src: 'ClashWiki', date, how: '探针脚本检测加人工复核' });
const grU = { list: 'Netflix、ChatGPT、Disney+、HBO Max、YouTube Premium、TikTok', src: 'GateRank', date: '2026-12-05', how: '该站收录时登记的资料，不是检测结果' };
const GRC = '自建客户端，也支持 Clash、Clash Verge、Shadowrocket 等通用客户端';
const jwU = (list: string, tested = false) => ({ list, src: '机场博客', date: '2026-10-14', how: tested ? '该站称编辑部实测' : '该站标注，多为官方说法' });

export const FOUND: Record<string, Found> = {
  xingdaomeng: { unlock: [jwU('ChatGPT、Claude、Gemini', true)] },
  guangsuyun: { unlock: [jwU('ChatGPT、Claude、Gemini')] },
  ermaoyun: { unlock: [jwU('Claude、Claude Code、ChatGPT、Codex、Gemini、Copilot', true)] },
  yuzhouyun: { unlock: [jwU('ChatGPT、Claude、Gemini')] },
  weifeng: {
    protocols: ['VLESS', 'ClashWiki'], unlock: [cwU('2026-10-11'), jwU('ChatGPT、Claude、Gemini')],
    speed: { date: '2026-10-11', avail: '96.0%', hk: '4,242 / 113ms', sg: '2,219 / 88ms', jp: '1,247 / 138ms', tw: '720 / 177ms', us: '114 / 247ms' },
  },
  feimaoyun: {
    protocols: ['VLESS', 'ClashWiki'], regions: ['香港、新加坡、日本、台湾、美国、德国、土耳其、菲律宾、越南', 'ClashWiki'],
    unlock: [cwU('2026-10-18'), jwU('ChatGPT、Claude、Gemini')],
    speed: { date: '2026-10-18', avail: '94.7%', hk: '605 / 193ms', sg: '249 / 171ms', jp: '355 / 170ms', tw: '89 / 151ms', us: '119 / 256ms' },
    note: 'VPSKnow 2026-09-20 晚间复测：美国节点 Speedtest 下载 111.92Mbps，4K 可播放',
  },
  lingmao: {
    protocols: ['VLESS', 'ClashWiki'], unlock: [cwU('2026-10-20')],
    speed: { date: '2026-10-20', avail: '100%', hk: '4,155 / 104ms', sg: '1,830 / 94ms', jp: '1,031 / 138ms', tw: '549 / 166ms', us: '90 / 250ms' },
  },
  weituyun: {
    regions: ['香港、新加坡、日本、台湾、美国、马来西亚、巴西、德国', 'ClashWiki'],
    speed: { date: '2026-12-02', avail: '96.8%', hk: '2,174 / 136ms', sg: '2,224 / 148ms', jp: '2,682 / 98ms', tw: '784 / 142ms', us: '429 / 182ms' },
  },
  muguang: {
    lines: ['IEPL 专线、IPLC 内网、三网 BGP 入口', '机场博客'], founded: ['2023 年', '机场博客称运营约 3 年'],
    regions: ['香港、日本、新加坡、美国', '机场博客'], devices: ['进阶版及以上不限', '机场博客'], stream: ['Netflix、Disney+、Max/HBO、YouTube、TikTok', '机场博客'],
    more: ['节点总数和协议官方没有公开（机场博客，2026-10-14）'],
    unlock: [jwU('ChatGPT、Claude、Cursor')],
  },
  dalaoyun: {
    gr: { days: '28', avail: '100%', lat: '793ms', down: '126Mbps', fail: '0%', score: '78.39', url: 'https://gate-rank.com/airports/jcb888-dalaoyunaff' }, pay: ['微信、支付宝、USDT', 'GateRank'], client: [GRC, 'GateRank'],
    byRegion: ['52 个：香港 16、新加坡 8、日本 10、台湾 5、美国 11、韩国 2', 'ClashWiki 测速'],
    lines: ['中转专线', 'ClashWiki'], protocols: ['VLESS', 'ClashWiki'], regions: ['香港、新加坡、日本、台湾、美国、韩国', 'ClashWiki'],
    unlock: [cwU('2026-08-22')],
    speed: { date: '2026-08-22', avail: '94.2%', hk: '1,491 / 119ms', sg: '900 / 104ms', jp: '765 / 143ms', tw: '436 / 168ms', us: '133 / 243ms' },
  },
  kuajie: {
    byRegion: ['50 个：香港 15、新加坡 10、日本 10，其余是台湾和美国', 'ClashWiki 测速'],
    protocols: ['VLESS', 'ClashWiki'], regions: ['香港、新加坡、日本、台湾、美国', 'ClashWiki'], unlock: [cwU('2026-10-01')],
    speed: { date: '2026-10-01', avail: '98.0%', hk: '4,090 / 118ms', sg: '1,726 / 101ms', jp: '1,090 / 139ms', tw: '483 / 178ms', us: '99 / 245ms' },
  },
  shanyue: {
    byRegion: ['50 个：香港 15、新加坡 10、日本 10，其余是台湾和美国', 'ClashWiki 测速'],
    protocols: ['VLESS', 'ClashWiki'], regions: ['香港、新加坡、日本、台湾、美国', 'ClashWiki'], unlock: [cwU('2026-10-09')],
    speed: { date: '2026-10-09', avail: '98.0%', hk: '4,261 / 120ms', sg: '2,432 / 109ms', jp: '1,056 / 137ms', tw: '595 / 226ms', us: '89 / 245ms' },
  },
  firefly: {
    byRegion: ['50 个：香港 15、新加坡 10、日本 10，其余是台湾和美国', 'ClashWiki 测速'],
    regions: ['香港、新加坡、日本、台湾、美国', 'ClashWiki'], unlock: [cwU('2026-10-15')],
    speed: { date: '2026-10-15', avail: '96.0%', hk: '4,238 / 108ms', sg: '3,073 / 105ms', jp: '799 / 140ms', tw: '428 / 163ms', us: '86 / 244ms' },
  },
  wuyou: {
    byRegion: ['50 个：香港 15、新加坡 10、日本 10，其余是台湾和美国', 'ClashWiki 测速'], stream: ['Netflix、Disney+、Max/HBO、TikTok', '机场博客'],
    lines: ['IPLC 专线', '机场博客；ClashWiki 记为中转专线'], regions: ['香港、新加坡、日本、台湾、美国', 'ClashWiki'],
    unlock: [cwU('2026-10-10'), jwU('ChatGPT、Claude、Gemini')],
    speed: { date: '2026-10-10', avail: '98.0%', hk: '4,195 / 108ms', sg: '1,545 / 130ms', jp: '844 / 141ms', tw: '628 / 190ms', us: '112 / 245ms' },
  },
  edgenova: {
    lines: ['IEPL 专线', '机场博客'], protocols: ['VLESS', '机场博客'], founded: ['2025 年', '机场博客称运营约 1 年'],
    byRegion: ['60+ 个节点，分地区数量没有公开', '机场博客'], regions: ['香港、台湾、新加坡、日本、美国、马来西亚', '机场博客'], devices: ['不限', '机场博客'], client: ['官方客户端（Windows、macOS、Android、iOS）', '机场博客'], stream: ['Netflix、Disney+、YouTube', '机场博客'],
    more: ['没有免费试用；退款规则官方还没有公布（机场博客，2026-10-14）'],
    unlock: [jwU('ChatGPT、Gemini')],
  },
  feiv: { protocols: ['VLESS', 'ClashWiki'], more: ['找机场 2026-10-31 傍晚的一次 Cloudflare 测速：下载 12.2Mbps、上传 18.1Mbps、延迟 140ms、丢包 1.8%；同时段 YouTube 1080p 直播 1587 帧掉 3 帧。只测了一次，没有记录是哪个节点'] },
  lingdongyun: { byRegion: ['60 个：香港 20、新加坡 10、台湾 10、日本 10、美国 10', 'tztuijian 的节点报告'] },
  langwang: { protocols: ['VLESS', 'ClashWiki'] },
  yinxingren: { protocols: ['VLESS', 'ClashWiki'], byRegion: ['60 个：香港 20、台湾 10、日本 10、新加坡 10、美国 10，倍率都是 1x', '找机场 2026-08-24 的后台快照'], regions: ['香港、台湾、日本、新加坡、美国', '找机场'] },
  huanqiuti: {
    lines: ['IPLC（官网页面的说法）', 'VPSKnow'], protocols: ['VLESS（商家资料的说法）', 'VPSKnow'], client: [GRC, 'GateRank'],
    byRegion: ['49 个：香港 19、台湾 10、新加坡 10、美国 10', 'GateRank'], regions: ['香港、台湾、新加坡、美国', 'GateRank'], pay: ['微信、支付宝、USDT', 'GateRank'], unlock: [grU],
    gr: { days: '28', avail: '100%', lat: '804ms', down: '31Mbps', fail: '0%', score: '78.32', url: 'https://gate-rank.com/airports/ppa123-huanqiutiaff' },
    note: 'VPSKnow 2026-09-27 测试：美国节点 4K 可播放，是机房 IP；建议先月付观察，当备用',
    more: ['美国节点 Speedtest 下载 119.75Mbps、上传 3.27Mbps、Ping 198ms（VPSKnow，2026-09-27）', '美国节点播放 YouTube 4K，2145 帧没有丢帧', '出口是美国圣何塞的机房 IP，不是住宅线路', '商家说的「60+ 节点、全解锁」VPSKnow 没有验证到；测试当时面板里是 12 个节点可用'],
  },
  shandianshu: {
    lines: ['IPLC（官网页面的说法）', 'VPSKnow'], regions: ['香港、台湾、新加坡、日本、美国', 'VPSKnow'], devices: ['不限（套餐页标注）', 'VPSKnow'],
    byRegion: ['50 个：香港 20、台湾 10、新加坡 10、美国 10', 'GateRank'], pay: ['微信、支付宝、USDT', 'GateRank'], client: [GRC, 'GateRank'], unlock: [grU],
    gr: { days: '33', avail: '100%', lat: '303ms', down: '92Mbps', fail: '0%', score: '79.65', url: 'https://gate-rank.com/airports/a133vip01-shandianshuaff' },
    note: 'VPSKnow 2026-09-28 测试：美国节点可用，是机房 IP；低价备用，先月付',
    more: ['美国节点下载 81.6Mbps、上传 3.3Mbps、Ping 203.5ms（VPSKnow，2026-09-28）', 'Google、YouTube、GitHub、Claude、ChatGPT 的连通性截图显示可用，没有验证真实账号长期使用', '出口是机房 IP；检测到 DNS 和 WebRTC 有泄漏提示，需要在客户端里调整设置'],
  },
  shenxing: {
    lines: ['IPLC / IEPL（官网页面的说法）', 'VPSKnow，该站写作「神行加速」'], regions: ['香港、台湾、日本、新加坡、美国', 'VPSKnow'], devices: ['不限（产品资料标注）', 'VPSKnow'], client: ['VPSKnow 只确认到专用客户端；GateRank 登记的是自建客户端加 Clash 等通用客户端', '两个来源说法不同'],
    byRegion: ['50 个：香港 20、台湾 10、新加坡 10、美国 10', 'GateRank'], pay: ['支付宝、微信、USDT', 'GateRank'], unlock: [grU],
    gr: { days: '28', avail: '100%', lat: '629ms', down: '76Mbps', fail: '1%', score: '80.63', url: 'https://gate-rank.com/airports/jcb0077-shenxingaff' },
    note: 'VPSKnow 2026-09-29 测试：是机房 IP；低价备用，先月付',
    more: ['美国节点播放 YouTube 4K，1119 帧里丢 2 帧（VPSKnow，2026-09-29）', 'Netflix、Claude 页面的截图显示可以打开，没有验证真实账号长期使用', '能不能用通用客户端两个来源说法不一，买之前先问清楚'],
  },
  liulianyun: {
    byRegion: ['49 个：香港 19、台湾 10、新加坡 10、美国 10', 'GateRank'], regions: ['香港、台湾、新加坡、美国', 'GateRank'], pay: ['微信、支付宝、USDT', 'GateRank'],
    client: ['自建客户端，也支持 Clash、Clash Verge、Shadowrocket 等通用客户端', 'GateRank'], unlock: [grU],
    gr: { days: '28', avail: '100%', lat: '553ms', down: '81Mbps', fail: '0%', score: '77.45', url: 'https://gate-rank.com/airports/jcb666-liulianyunaff' },
  },
  yunjiexian: {
    byRegion: ['50 个：香港 20、台湾 10、新加坡 10、美国 10', 'GateRank'], regions: ['香港、台湾、新加坡、美国', 'GateRank'], client: ['自建客户端', 'GateRank'],
    gr: { days: '28', avail: '100%', lat: '524ms', down: '162Mbps', fail: '0%', score: '81.65', url: 'https://gate-rank.com/airports/jcb666-yunjiexianaff' },
    more: ['有官方 Telegram 频道；解锁能力和支付方式 GateRank 没有收录（2026-12-05）'],
  },
  tiziyun: { byRegion: ['60 个：香港 20、台湾 10、日本 10、新加坡 10、美国 10，倍率都是 1x', '找机场 2026-08-24 的后台快照'], regions: ['香港、台湾、日本、新加坡、美国', '找机场'] },
  // 榴莲云：VPSKnow 上有同名服务的测评，但它记的套餐是 ¥8/月 60GB，和本站资料（¥24/月 140GB）对不上，可能不是同一家，不采用。
};
export const SRC_URL: Record<string, string> = { GateRank: 'https://gate-rank.com/rankings/all', 找机场: 'https://www.findjichang.com/', ClashWiki: 'https://clashwiki.wiki/airport', 机场博客: 'https://jichangweblog.co/recommend/', VPSKnow: 'https://vpsknow.com/airport-recommendations' };
