// 客户端目录。下载链接只指向官方发布页，不提供第三方安装包。

export type Client = {
  slug: string;
  name: string;
  platforms: string;
  core: string;
  official: string;
  officialLabel: string;
  summary: string;
  fit: string;
  steps: string[];
  notes: string[];
};

export const clients: Client[] = [
  {
    slug: 'clash-verge',
    name: 'Clash Verge Rev',
    platforms: 'Windows / macOS / Linux',
    core: 'mihomo（Clash Meta）',
    official: 'https://github.com/clash-verge-rev/clash-verge-rev/releases',
    officialLabel: 'GitHub Releases',
    summary: '桌面端最常用的图形客户端，界面清晰，支持订阅管理、规则分流与 TUN 模式。',
    fit: '电脑端新手首选',
    steps: ['在官方发布页下载对应系统的安装包并安装', '打开「订阅」页，粘贴机场提供的 Clash 订阅链接并导入', '在「代理」页选择节点，回到首页打开「系统代理」'],
    notes: ['只从官方 GitHub 发布页下载，搜索引擎里的同名下载站风险较高', '游戏或命令行不走代理时，再考虑开启 TUN 模式'],
  },
  {
    slug: 'v2rayn',
    name: 'v2rayN',
    platforms: 'Windows / macOS / Linux',
    core: 'Xray / sing-box',
    official: 'https://github.com/2dust/v2rayN/releases',
    officialLabel: 'GitHub Releases',
    summary: '老牌桌面客户端，协议支持全，适合需要手动管理节点的用户。',
    fit: '需要 VLESS、Reality 等协议或习惯手动管理节点的用户',
    steps: ['从官方发布页下载并解压', '在「订阅分组」里添加机场的通用订阅链接并更新', '选中节点设为活动服务器，在托盘图标里开启系统代理'],
    notes: ['订阅格式要选通用（Base64）订阅，而不是 Clash 配置'],
  },
  {
    slug: 'shadowrocket',
    name: 'Shadowrocket（小火箭）',
    platforms: 'iOS / iPadOS',
    core: '自研',
    official: 'https://apps.apple.com/us/app/shadowrocket/id932747118',
    officialLabel: 'App Store（非国区）',
    summary: 'iPhone 上最常用的代理客户端，付费应用，需要非国区 Apple ID 购买。',
    fit: 'iPhone / iPad 用户',
    steps: ['使用非国区 Apple ID 在 App Store 购买下载', '点右上角「+」，类型选 Subscribe，粘贴订阅链接', '选择节点后打开顶部连接开关，首次需允许添加 VPN 配置'],
    notes: ['不要使用来路不明的共享 Apple ID 登录 iCloud，只在 App Store 里登录', '机场通常提供「一键导入小火箭」按钮，比手动粘贴更省事'],
  },
  {
    slug: 'sing-box',
    name: 'sing-box',
    platforms: 'iOS / Android / macOS / Windows / Linux',
    core: 'sing-box',
    official: 'https://github.com/SagerNet/sing-box/releases',
    officialLabel: 'GitHub Releases',
    summary: '新一代通用代理平台，性能好、协议新，但配置门槛比 Clash 系高。',
    fit: '有一定基础、想用 Hysteria2 / TUIC 等新协议的用户',
    steps: ['从官方渠道安装对应平台的客户端', '在 Profiles 中新建远程配置，填入机场提供的 sing-box 订阅', '启用配置并在 Dashboard 中启动'],
    notes: ['需要机场提供 sing-box 格式订阅，否则要自行转换'],
  },
  {
    slug: 'clash-meta-android',
    name: 'Clash Meta for Android',
    platforms: 'Android',
    core: 'mihomo（Clash Meta）',
    official: 'https://github.com/MetaCubeX/ClashMetaForAndroid/releases',
    officialLabel: 'GitHub Releases',
    summary: '安卓端的 Clash 系客户端，与桌面端订阅通用，支持分应用代理。',
    fit: '安卓手机用户',
    steps: ['从官方发布页下载 APK 安装', '进入「配置」→ 新建 → URL，粘贴 Clash 订阅链接并保存', '选中该配置，回到首页点击启动'],
    notes: ['可以在「访问控制」里设置哪些 App 走代理'],
  },
  {
    slug: 'hiddify',
    name: 'Hiddify',
    platforms: 'Windows / macOS / Linux / Android / iOS',
    core: 'sing-box',
    official: 'https://github.com/hiddify/hiddify-app/releases',
    officialLabel: 'GitHub Releases',
    summary: '全平台开源客户端，界面极简，粘贴订阅即可连接。',
    fit: '想在多台设备上用同一款客户端的用户',
    steps: ['从官方发布页或应用商店安装', '点击「新建配置」，从剪贴板导入订阅链接', '点击中间的连接按钮'],
    notes: ['功能比 Clash Verge 少，胜在简单'],
  },
];
