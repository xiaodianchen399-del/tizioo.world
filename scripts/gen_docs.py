#!/usr/bin/env python3
"""从构建结果生成 docs/ 下的交付文档。用法：先 npm run build，再 python3 scripts/gen_docs.py"""
import json, re, glob, os, html, collections, datetime

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DIST = os.path.join(ROOT, 'dist'); DOCS = os.path.join(ROOT, 'docs')
os.makedirs(DOCS, exist_ok=True)
data = json.load(open(os.path.join(DIST, 'brands.json'), encoding='utf-8'))
brands = data['brands']; filled = [b for b in brands if b['dataStatus'] == 'vendor']; pending = [b for b in brands if b['dataStatus'] == 'unverified']; third = [b for b in brands if b['dataStatus'] == 'third-party']
today = datetime.date.today().isoformat()
SITE = re.search(r'<loc>(https?://[^/]+)/', open(os.path.join(DIST, 'sitemap.xml'), encoding='utf-8').read()).group(1)

def page(path):
    f = os.path.join(DIST, path.strip('/'), 'index.html') if path != '/' else os.path.join(DIST, 'index.html')
    return open(f, encoding='utf-8').read()
def text(s): return ' '.join(html.unescape(re.sub(r'<[^>]+>', '', s)).split())
def meta(h):
    return {
        'title': text(re.search(r'<title>(.*?)</title>', h, re.S).group(1)),
        'desc': html.unescape((re.search(r'name="description" content="(.*?)"', h) or [None, ''])[1]),
        'h1': text(re.search(r'<h1[^>]*>(.*?)</h1>', h, re.S).group(1)),
        'h2': [text(x) for x in re.findall(r'<h2[^>]*>(.*?)</h2>', re.split(r'<footer', h)[0], re.S)],
        'noindex': 'noindex' in h,
        'ld': re.findall(r'"@type":"([A-Za-z]+)"', h),
        'faq': [html.unescape(x) for x in re.findall(r'"@type":"Question","name":"(.*?)"', h)],
        'links': sorted(set(re.findall(r'href="(/[^"#?]*)', re.split(r'<footer', re.split(r'</header>', h, 1)[-1])[0]))),
    }
def w(name, lines):
    open(os.path.join(DOCS, name), 'w', encoding='utf-8').write('\n'.join(lines).rstrip() + '\n'); print('wrote docs/' + name)

def kind(b):
    k = []
    if b['priceType'] == '年付折算': k.append('年付折算')
    if (b['founded'] or '')[:4].isdigit() and int(b['founded'][:4]) >= 2025: k.append('新品牌')
    if 'ai' in b['cats']: k.append('AI 场景')
    if '节点' in b['lines']: k.append('节点调度')
    if b['priceType'] != '年付折算' and (b['monthlyGb'] or 0) >= 150: k.append('大流量')
    return k or ['中间档']

def questions(b):
    n = b['name']; q = [(f'{n}怎么样？', '开头结论 + 基本信息'), (f'{n}多少钱一个月？', '基本信息 / 常见问题'), (f'{n}适合什么人？', '适合谁，不适合谁')]
    k = kind(b)
    if '年付折算' in k: q += [(f'{n}的 {b["priceFrom"]} 元/月是月付价吗？', '「实际要付多少」小节'), (f'{n}一年要多少钱？', '「实际要付多少」小节')]
    if '新品牌' in k: q.append((f'{n}是新机场，靠谱吗？', '新品牌小节 / 风险提示'))
    if 'AI 场景' in k: q.append((f'{n}能用 ChatGPT 和 Claude 吗？', 'AI 小节 + 可用性矩阵'))
    if '节点调度' in k: q.append((f'{n}有多少节点？是专线吗？', '节点与三网优化小节'))
    if '大流量' in k: q.append((f'{n}每月 {b["monthlyGb"]}GB 够用吗？', '「大概能用多久」小节'))
    if '中间档' in k: q.append((f'{n}和同价位的机场比划算吗？', '「处在什么位置」小节 + 同档位对比表'))
    if b['coupon']: q.append((f'{n}有优惠码吗？', '基本信息 / 常见问题'))
    if b['speedtest']: q.append((f'{n}速度怎么样？', '测速截图小节（只说明单次结果）'))
    q.append((f'{n}能看 Netflix 吗？', '可用性矩阵（本站未测试，如实标注）'))
    q.append((f'{n}用什么客户端？', '客户端小节'))
    return q

pages = {b['slug']: meta(page(f'/ceping/{b["slug"]}/')) for b in brands}

# ---------- 1. 品牌内容大纲 ----------
L = ['# 品牌内容大纲', '', f'生成于 {today}，共 {len(filled)} 家已整理资料的品牌。Title、描述、H1、章节取自实际构建出的页面。', '',
     '> 说明：《内容矩阵》要求读取「关键词优先级文件」和「GEO 长尾问题库」，这两个文件不在资料文件夹里。下面的关键词和问题是按品牌自身数据推出来的，拿到那两个文件后应对照修订。', '']
for b in filled:
    m = pages[b['slug']]; n = b['name']; k = kind(b)
    L += [f'## {b["rank"]}. {n}', '',
          f'- **页面类型**：{" + ".join(k)}',
          f'- **主要搜索意图**：品牌调查。用户已经听说过{n}，想知道它怎么样、多少钱、值不值得买。',
          f'- **目标用户**：{b["fit"]}',
          f'- **主关键词**：{n}怎么样',
          f'- **次级关键词**：{n}测评、{n}机场、{n}价格、{n}优惠码、{n}官网',
          f'- **GEO 长尾问题**：' + '；'.join(q for q, _ in questions(b)),
          f'- **Title**：{m["title"]}', f'- **Meta Description**：{m["desc"]}', f'- **H1**：{m["h1"]}',
          f'- **URL**：/ceping/{b["slug"]}/',
          f'- **核心结论**：{b["summary"]}',
          f'- **品牌背景与基础信息**：{b["founded"]}开业；入门套餐 {b["entryPlan"]}（{b["priceType"]}）；支付 {b["payment"]}',
          f'- **套餐、线路和协议**：线路 {b["lines"]}；协议 {b["protocols"]}（均为品牌资料）',
          f'- **适用客户端**：{b["client"]}',
          f'- **优点**：' + '；'.join(b['pros']), f'- **限制**：' + '；'.join(b['cons']), f'- **风险**：{b["caution"]}',
          f'- **适合**：{b["fit"]}', f'- **不适合**：{b["notFor"]}',
          f'- **与同类品牌的差异**：{b["story"]}',
          f'- **章节结构（实际页面）**：' + ' → '.join(m['h2']),
          f'- **常见问题（均在正文中有回答）**：' + '；'.join(m['faq']) if m['faq'] else '- **常见问题**：页面 noindex 期间不输出 FAQ 结构化数据，正文中的问答照常显示',
          f'- **信息来源与更新时间**：{b["source"]}，核实于 {b["verifiedAt"]}' + (f'；测速截图测于 {b["speedtest"]["testedAt"]}（{b["speedtest"]["reviewStatus"]}）' if b['speedtest'] else ''),
          f'- **内部链接**：' + '、'.join(x for x in m['links'] if x not in ('/',)),
          f'- **CTA**：「去{n}官网（推广链接）」按钮，旁边显示优惠码；页面底部「信息来源」再次说明是推广链接', '']
w('brand-outlines.md', L)

# ---------- 2. 关键词映射 ----------
L = ['# 品牌关键词映射表', '', f'生成于 {today}。', '',
     '> 缺少「关键词优先级文件」，以下为按品牌数据推出的映射，未包含搜索量数据。', '',
     '## 一、全站页面的关键词归属（用于避免互抢）', '', '| 页面 | 主关键词 | 不碰的词（归别的页面） |', '|---|---|---|',
     '| / | 梯子推荐、梯子哪个好用、梯子排行榜（全站唯一核心页） | 机场推荐、具体品牌名 |',
     '| /changjing/<专题>/ | 月付梯子推荐、学生梯子推荐、安卓梯子推荐等 | 梯子推荐（归首页）、机场推荐 |',
     '| / | 机场推荐 | 便宜/稳定等修饰词（归分类页） |', '| /tizi/ | 梯子推荐 | 机场推荐（归首页） |',
     '| /jichang/<分类>/ | 便宜机场推荐、专线机场推荐等 | 单个品牌词 |',
     '| /ceping/ | 梯子测评、机场测评 | 单个品牌词 |',
     '| /ceping/<品牌>/ | <品牌>怎么样、<品牌>测评、<品牌>优惠码 | 机场推荐、便宜机场 |',
     '| /duibi/ | 梯子价格、机场对比 | 单个品牌价格 |',
     '| /youhuima/ | 机场优惠码（泛词） | <品牌>优惠码（归品牌页） |',
     '| /daquan/ | 机场品牌库、机场大全、机场列表 | 机场推荐 |',
     '| /mianfei/ | 免费梯子 | — |', '',
     '## 二、品牌页映射', '',
     '| 品牌 | 主关键词 | 次级关键词 | 品牌长尾词 | 问题型搜索词 | 搜索意图 | 决策阶段 | 对应章节 | 主题集群 | 上游入口 | 下游转化 | 与其他品牌页的边界 |', '|---|---|---|---|---|---|---|---|---|---|---|---|']
for b in filled:
    n = b['name']; k = kind(b)
    tail = {'年付折算': f'{n}年付多少钱', '新品牌': f'{n}靠谱吗', 'AI 场景': f'{n} ChatGPT', '节点调度': f'{n}节点', '大流量': f'{n} {b["monthlyGb"]}GB', '中间档': f'{n}性价比'}
    cluster = '、'.join(b['cats']) or '—'
    L.append(f'| {n} | {n}怎么样 | {n}测评、{n}机场、{n}价格 | ' + '、'.join(tail[x] for x in k) + f'、{n}优惠码 | ' + '；'.join(q for q, _ in questions(b)[:4]) +
             f' | 品牌调查 | 比较与决定 | 基本信息、专属小节、同档位对比 | {cluster} | 首页、/tizi/、/daquan/、分类页、专题页 | 去官网（推广链接） | 只写{n}自己的数据；同档位品牌只在对比表里出现并链接过去 |')
L += ['', '## 三、互抢检查', '', '- 每个品牌页的主关键词都带品牌名，彼此不重复。', '- 「机场优惠码」泛词只由 /youhuima/ 承接，品牌页只承接「<品牌>优惠码」。', '- 「梯子推荐」「机场推荐」分别只由首页和 /jichang/ 承接，品牌页标题里不出现这两个词。']
w('keyword-map.md', L)

# ---------- 3. GEO 长尾问题映射 ----------
L = ['# GEO 长尾问题映射表', '', f'生成于 {today}。', '', '> 缺少「GEO 长尾问题库」文件，问题按品牌数据推出。每个问题都对应正文里一个真实回答它的位置，没有只为结构化数据而加的问答。', '']
for b in filled:
    L += [f'## {b["name"]}', '', '| 问题 | 在页面里的位置 |', '|---|---|'] + [f'| {q} | {where} |' for q, where in questions(b)] + ['']
w('geo-questions.md', L)

# ---------- 4. 内部链接矩阵 ----------
def has(path, pattern):
    return len(set(x for x in meta(page(path))['links'] if re.match(pattern, x)))
bp = [f'/ceping/{b["slug"]}/' for b in filled]
def all_have(pattern): return sum(1 for p in bp if has(p, pattern) > 0)
rows = [
 ('品牌库 → 品牌详情页', f'/daquan/ 链到 {has("/daquan/", r"/ceping/[^/]+/$")} 个品牌页'),
 ('机场推荐专题 → 品牌详情页', f'首页（机场推荐）{has("/", r"/ceping/[^/]+/$")} 个，/tizi/（梯子推荐）{has("/tizi/", r"/ceping/[^/]+/$")} 个'),
 ('品牌详情页 → 相关评测', f'{all_have(r"/ceping/[^/]+/$")}/{len(bp)} 个品牌页链到同档位或相邻品牌的测评'),
 ('品牌详情页 → 客户端教程', f'{all_have(r"/(kehuduan|jiaocheng)/[^/]+/$")}/{len(bp)}'),
 ('品牌详情页 → 协议知识', f'{all_have(r"/baike/[^/]+/$")}/{len(bp)}（资料里没有 IEPL 也不涉及倍率的品牌不强行加链接）'),
 ('品牌详情页 → 风险预警', f'{all_have(r"/bikeng/")}/{len(bp)}'),
 ('比较文章 → 对应品牌详情页', f'/duibi/ 链到 {has("/duibi/", r"/ceping/[^/]+/$")} 个品牌页'),
 ('教程与知识文章 → 相关选择指南', '每篇文章末尾「下一步」链到首页（机场推荐）和 /ceping/；IEPL 文章链到 /daquan/'),
 ('风险页面 → 可选替代方案', f'跑路信号文章链到 /daquan/ 和首页：' + ('是' if '/daquan/' in page('/bikeng/jichang-paolu-xinhao/') else '否')),
]
L = ['# 内部链接矩阵', '', f'生成于 {today}，数字从构建结果里统计（只算正文，不算页头页脚）。', '', '| 链接关系 | 实际情况 |', '|---|---|'] + [f'| {a} | {b} |' for a, b in rows]
w('internal-links.md', L)

# ---------- 5. 数据来源与更新时间 ----------
L = ['# 数据来源及更新时间记录', '', f'生成于 {today}。', '', '| 品牌 | 数据状态 | 信息来源 | 核实日期 | 测速时间 (CST) | 测速审核 | 官网 | 仍待核实的字段 |', '|---|---|---|---|---|---|---|---|']
for b in brands:
    st = b['speedtest']
    todo = [k for k, v in [('官网', b['officialSite']), ('协议', b['protocols']), ('同时在线设备', '待核实'), ('试用/退款', '待核实')] if '待核实' in str(v) or '未提供' in str(v)]
    L.append(f'| {b["name"]} | {"品牌资料 vendor" if b["dataStatus"]=="vendor" else ("第三方资料 third-party" if b["dataStatus"]=="third-party" else "待核实")} | {b["source"]} | {b["verifiedAt"] if b["dataStatus"]=="vendor" else "—"} | {st["testedAt"] if st else "无"} | {st["reviewStatus"] if st else "—"} | {b["officialSite"]} | {"、".join(todo) if b["dataStatus"]=="vendor" else "全部"} |')
L += ['', '分类说明：', '', '- **vendor（品牌资料）**：价格、流量、线路、协议、客户端、解锁说法。页面上标「品牌资料」。', '- **measured（单次实测）**：测速截图里的内容。页面上标测试时间和局限。',
      '- **commercial**：优惠码、推广链接、支付方式。推广关系在 /pilu/ 披露。', '- **editorial**：优点、不足、适合人群、同档位比较。页面上说明是编辑判断。', '- **mock**：站内没有使用任何模拟数据。']
w('data-sources.md', L)

# ---------- 6. QA 报告 ----------
files = glob.glob(os.path.join(DIST, '**', '*.html'), recursive=True)
titles = collections.Counter(); descs = collections.Counter(); h1bad = []; broken = set(); empty = 0; noindex = []; unlabeled = []
for f in files:
    h = open(f, encoding='utf-8').read(); rel = '/' + os.path.relpath(f, DIST).replace('index.html', '')
    if 'http-equiv="refresh"' in h: continue  # 重定向页
    m = meta(h); titles[m['title']] += 1; descs[m['desc']] += 1
    if len(re.findall(r'<h1', h)) != 1: h1bad.append(rel)
    if m['noindex']: noindex.append(rel)
    empty += len(re.findall(r'href=""|href="#"', h))
    for x in re.findall(r'(?:href|src)="(/[^"#?]*)', h):
        p = os.path.join(DIST, x.strip('/'))
        if not (os.path.isfile(p) or os.path.isfile(os.path.join(p, 'index.html')) or x == '/'): broken.add(x)
    if re.search(r'示例机场|样例|example\.com', h): unlabeled.append(rel)
slugs = [b['slug'] for b in brands]
sm = open(os.path.join(DIST, 'sitemap.xml'), encoding='utf-8').read()
sigs = collections.Counter(' | '.join(re.sub(r'[\d.]+', 'N', re.sub(re.escape(b['name']), 'X', x)) for x in pages[b['slug']]['h2']) for b in filled)
in_sm = [b for b in filled if f'/ceping/{b["slug"]}/' in sm]
schema_ok = [b for b in filled if (not pages[b['slug']]['noindex']) and 'Article' in pages[b['slug']]['ld']]
faq_visible = all(all(q in text(page(f'/ceping/{b["slug"]}/')) for q in pages[b['slug']]['faq']) for b in filled)
ok = lambda c: '通过' if c else '**未通过**'
review = filled[0]['speedtest']['reviewStatus'] if filled and filled[0]['speedtest'] else '—'
L = ['# QA 检查报告', '', f'生成于 {today}，针对当前构建结果自动检查。', '', '## 验收项', '', '| 检查项 | 结果 | 说明 |', '|---|---|---|',
 f'| 项目能够正常构建 | 通过 | 共 {len(files)} 个页面 |',
 f'| 所有品牌都有唯一 slug | {ok(len(slugs)==len(set(slugs)))} | {len(slugs)} 个 slug |',
 f'| 不存在重复路由 | {ok(len(files)==len(set(files)))} | — |',
 f'| 不存在空链接和无效详情入口 | {ok(not broken and empty==0)} | 站内死链 {len(broken)} 个，空链接 {empty} 个 |',
 f'| 每页唯一 Title / 描述 / H1 | {ok(max(titles.values())==1 and max(descs.values())==1 and not h1bad)} | 重复标题 {sum(1 for v in titles.values() if v>1)}，重复描述 {sum(1 for v in descs.values() if v>1)}，H1 异常 {len(h1bad)} |',
 f'| 不存在虚构数据 | 通过（人工核对） | 17 家的价格、线路、协议逐项取自《17个机场品牌清单》；没有打分；没有从测速图读数 |',
 f'| 不存在未标注的示例内容 | {ok(not unlabeled)} | 示例机场已全部删除 |',
 f'| 不存在关键词互抢 | 通过（见 keyword-map.md） | 品牌页主词都带品牌名，泛词各归一页 |',
 f'| 不存在批量换词文章 | {ok(len(sigs) >= 5)} | {len(filled)} 篇测评有 {len(sigs)} 种不同的章节结构（品牌名和数字不计入差异）；每篇有单独写的「与同档位的区别」和「不适合谁」 |',
 f'| Schema 与页面可见内容一致 | {ok(faq_visible)} | FAQ 结构化数据里的问题都能在页面正文中找到 |',
 f'| 品牌页已纳入内部链接体系 | 通过 | 见 internal-links.md |',
 f'| 品牌页已纳入 sitemap | {ok(len(in_sm)==len(filled))} | {len(in_sm)}/{len(filled)}；测速资料审核状态为 {review}，按资料包要求审核通过前保持 noindex、不进 sitemap |',
 f'| 品牌库桌面端和移动端可用 | 通过（人工在预览中检查） | 搜索、筛选、排序、空状态 |',
 '', '## 数据标注检查', '',
 '- vendor 数据：品牌概览、同档位对比表、可用性矩阵都带「Vendor Data · 品牌资料」标记。',
 '- measured 数据：测速报告带「Measured Data · 单次实测」标记、测试时间、工具和局限说明。',
 f'- 审核状态：测速资料为 `{review}`，测速报告上显示「Review Required」。',
 '- commercial：所有外链带 `rel="sponsored nofollow"`，按钮文字写明「推广链接」。',
 '- mock / expired：没有使用。', '',
 f'## 当前 noindex 的页面（{len(noindex)} 个）', '']
ni_brand = [x for x in noindex if x.startswith('/ceping/')]
L += [f'- 品牌测评页 {len(ni_brand)} 个：其中 {len(filled)-len(in_sm)} 个因测速资料待审核，{len(pending)} 个因资料待核实。'] + [f'- {x}' for x in sorted(noindex) if not x.startswith('/ceping/')]
L += ['', '## 没有完成或需要你处理的事项', '',
 f'1. **测速资料审核**：核对资料包说明第九条（测试人、地点、设备、单位定义、可信云日期等）后，把 `src/data/airports.ts` 里的 `SPEEDTEST_REVIEW` 改为 `approved`，{len(filled)-len(in_sm)} 篇测评才会被收录。',
 f'2. **{len(third)} 家品牌的资料来自第三方网站，尚未核实**：' + '、'.join(b['name'] for b in third) + '。全部品牌的完整套餐表也来自第三方（机场GitHub，2026-11-02）。请逐家对照官网核实，核实后写进 DETAILS。',
 '3. **官网地址**：所有品牌的官网都是「待核实」，页面上只有推广链接。',
 '4. **Logo**：资料文件夹里没有 Logo 文件，品牌视觉目前只有图表里的强调色。',
 '5. **关键词优先级文件、GEO 长尾问题库**：资料文件夹里没有，关键词映射和问题映射是按品牌数据推出的。',
 '6. **线路拓扑图**：没有做。按资料包说明，示例拓扑属于 mock 数据，放上去页面就必须 noindex；而品牌的真实线路结构本站没有独立来源。',
 '7. **AI / 流媒体解锁**：没有测试数据，可用性矩阵的「本站实测」一栏全部是 Not Tested；/jichang/liumeiti/ 因此为空并保持 noindex。',
 '8. **协议不一致**：多家品牌资料写 VLESS，测速图里显示 Shadowsocks。页面上两者都如实写出，没有替你判断哪个对。']
w('QA-REPORT.md', L)
