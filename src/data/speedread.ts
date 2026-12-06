// 从本站保留的 17 张测速截图里人工读出的分地区读数。
// 只写区间和个数，不算平均值，不排名次；每个数字都能对着 /speedtest/<slug>.jpg 原图核对。
// 「MB」是测速工具显示的单位，照抄。kind：ss5 = MAI-TEST-BOT、5Gbps 后端；vless9 = 喵速、9Gbps 后端，两组不能互相比。
export type Reg = { r: string; n: number; rtt: string; spd: string };
export type SpeedRead = { kind: 'ss5' | 'vless9'; nodes: number; regs: Reg[]; say: string; odd?: string };

export const SPEEDREAD: Record<string, SpeedRead> = {
  xingdaomeng: { kind: 'ss5', nodes: 55, say: '香港、新加坡节点的延迟和速度比较整齐，台湾和美国节点明显慢一截', regs: [
    { r: '香港', n: 20, rtt: '25–30ms，4 个约 105ms', spd: '55–70MB，1 个 0B' },
    { r: '台湾', n: 4, rtt: '129–259ms', spd: '6–46MB，2 个低于 15MB' },
    { r: '新加坡', n: 11, rtt: '62–76ms，1 个 145ms', spd: '45–66MB，1 个约 8MB' },
    { r: '日本', n: 10, rtt: '79–107ms', spd: '26–54MB' },
    { r: '美国', n: 10, rtt: '170–179ms，1 个 349ms', spd: '14–34MB' },
  ] },
  guangsuyun: { kind: 'ss5', nodes: 54, say: '五个地区的速度都落在 50–75MB 一带，美国节点没有明显掉速，地区之间差距很小', regs: [
    { r: '香港', n: 19, rtt: '14–33ms，1 个 201ms', spd: '54–75MB，1 个 0B' },
    { r: '台湾', n: 5, rtt: '82–120ms', spd: '52–61MB，1 个约 8MB' },
    { r: '新加坡', n: 10, rtt: '51–74ms，1 个 138ms', spd: '55–73MB' },
    { r: '日本', n: 10, rtt: '69–74ms', spd: '60–68MB' },
    { r: '美国', n: 10, rtt: '161–163ms', spd: '54–72MB' },
  ] },
  sogoyun: { kind: 'ss5', nodes: 62, say: '日本和新加坡后半段节点比香港还快，美国节点也在 50MB 以上；马来西亚和欧洲等冷门地区只能算连得上', regs: [
    { r: '香港', n: 20, rtt: '14–23ms', spd: '44–61MB，1 个 0B' },
    { r: '台湾', n: 5, rtt: '72–124ms', spd: '42–50MB' },
    { r: '新加坡', n: 10, rtt: '51–82ms', spd: '47–99MB' },
    { r: '日本', n: 10, rtt: '78–89ms', spd: '72–106MB' },
    { r: '美国', n: 9, rtt: '171–179ms', spd: '50–86MB' },
    { r: '其他地区', n: 8, rtt: '140–486ms', spd: '马来西亚 2 个 0B，其余 2–8MB' },
  ] },
  weifeng: { kind: 'vless9', nodes: 50, say: '香港节点的速度很整齐，新加坡和日本起伏大，美国节点只有十几 MB', regs: [
    { r: '香港', n: 15, rtt: '97–115ms，1 个 211ms', spd: '469–546MB' },
    { r: '台湾', n: 5, rtt: '151–213ms', spd: '73–103MB，1 个 0B' },
    { r: '新加坡', n: 10, rtt: '78–96ms', spd: '135–401MB' },
    { r: '日本', n: 10, rtt: '135–143ms', spd: '80–258MB，1 个接近 0' },
    { r: '美国', n: 10, rtt: '243–250ms', spd: '10–21MB' },
  ] },
  feimaoyun: { kind: 'ss5', nodes: 62, say: '主流五个地区的最大速度都在 55–86MB 之间，美国节点没有掉队；冷门地区节点慢', odd: '这张图「平均速度」一列的数字比「最大速度」还高（例如 671.4MB 对 75.30MB），小数点疑似错位，下表速度只取「最大速度」一列。', regs: [
    { r: '香港', n: 20, rtt: '16–26ms，个别约 80ms', spd: '最大 60–81MB' },
    { r: '台湾', n: 5, rtt: '45–130ms', spd: '最大 65–83MB' },
    { r: '新加坡', n: 10, rtt: '51–63ms，3 个约 162ms', spd: '最大 61–86MB' },
    { r: '日本', n: 10, rtt: '60–76ms，1 个 212ms', spd: '最大 55–86MB' },
    { r: '美国', n: 10, rtt: '162–178ms', spd: '最大 62–80MB' },
    { r: '其他地区', n: 9, rtt: '127–721ms', spd: '最大多在 27MB 以下' },
  ] },
  ermaoyun: { kind: 'ss5', nodes: 63, say: '主流五个地区都在 55MB 以上，起伏小；欧洲、泰国等冷门节点基本跑不了大流量', regs: [
    { r: '香港', n: 20, rtt: '24–31ms', spd: '82–91MB，1 个 67MB' },
    { r: '台湾', n: 5, rtt: '100–132ms', spd: '61–80MB' },
    { r: '新加坡', n: 10, rtt: '63–82ms', spd: '72–88MB' },
    { r: '日本', n: 10, rtt: '77–90ms', spd: '54–88MB' },
    { r: '美国', n: 10, rtt: '170–176ms', spd: '57–74MB，1 个 21MB' },
    { r: '其他地区', n: 8, rtt: '144–560ms', spd: '马来西亚 10–12MB，其余多数很低，3 个接近 0' },
  ] },
  weituyun: { kind: 'ss5', nodes: 53, say: '香港、日本、美国节点比较整齐，新加坡节点之间差距大，马来西亚 2 个节点没测出速度', regs: [
    { r: '香港', n: 20, rtt: '19–30ms', spd: '53–65MB，1 个 41MB' },
    { r: '台湾', n: 5, rtt: '110–126ms，1 个 215ms', spd: '40–53MB' },
    { r: '日本', n: 9, rtt: '75–94ms，1 个 169ms', spd: '45–62MB' },
    { r: '新加坡', n: 8, rtt: '60–70ms，2 个超过 160ms', spd: '26–63MB，1 个 0B' },
    { r: '美国', n: 9, rtt: '168–179ms，1 个 336ms', spd: '48–61MB，1 个 32MB' },
    { r: '马来西亚', n: 2, rtt: '174–177ms', spd: '2 个都是 0B' },
  ] },
  yuzhouyun: { kind: 'vless9', nodes: 50, say: '香港和新加坡节点速度高，日本起伏大，台湾和美国节点慢得多', regs: [
    { r: '香港', n: 15, rtt: '96–121ms', spd: '470–550MB，1 个 0B' },
    { r: '台湾', n: 5, rtt: '151–179ms', spd: '29–77MB' },
    { r: '新加坡', n: 10, rtt: '86–109ms，1 个 184ms', spd: '331–523MB，1 个接近 0' },
    { r: '日本', n: 10, rtt: '137–144ms', spd: '22–170MB' },
    { r: '美国', n: 10, rtt: '241–247ms', spd: '8–12MB' },
  ] },
  u1s1: { kind: 'ss5', nodes: 62, say: '香港、新加坡、日本节点都在 100MB 上下，很整齐；美国节点多数只有 5–10MB，日本节点延迟偏高', regs: [
    { r: '香港', n: 19, rtt: '14–20ms，2 个超过 90ms', spd: '94–107MB' },
    { r: '台湾', n: 4, rtt: '62–235ms', spd: '30–100MB' },
    { r: '新加坡', n: 10, rtt: '53–70ms', spd: '99–108MB，1 个 17MB' },
    { r: '日本', n: 10, rtt: '152–200ms，1 个 955ms', spd: '81–110MB' },
    { r: '美国', n: 10, rtt: '161–166ms', spd: '多数 5–10MB，3 个在 30–68MB' },
    { r: '其他地区', n: 9, rtt: '135–358ms', spd: '多在 5–26MB，1 个接近 0' },
  ] },
  jilianyun: { kind: 'ss5', nodes: 62, say: '香港节点速度高但延迟不齐，日本和美国节点之间差距很大，主要用这两个地区的要留意', regs: [
    { r: '香港', n: 19, rtt: '多数 24–33ms，5 个在 107–291ms', spd: '60–99MB，1 个 35MB' },
    { r: '台湾', n: 5, rtt: '89–230ms', spd: '8–74MB，3 个低于 13MB' },
    { r: '新加坡', n: 9, rtt: '61–98ms，3 个约 165–175ms', spd: '44–84MB，1 个约 12MB' },
    { r: '日本', n: 10, rtt: '172–241ms，1 个 316ms', spd: '1–68MB，7 个低于 26MB' },
    { r: '美国', n: 10, rtt: '158–174ms，1 个 1787ms', spd: '5–73MB，5 个低于 30MB' },
    { r: '其他地区', n: 8, rtt: '153–646ms', spd: '马来西亚 1 个 67MB，其余多在 30MB 以下' },
  ] },
  quanqiuyun: { kind: 'ss5', nodes: 63, say: '香港、台湾、新加坡节点整齐，美国节点也有 45MB 以上；日本节点延迟在 200ms 上下，比美国节点还高', regs: [
    { r: '香港', n: 20, rtt: '14–22ms，1 个 89ms', spd: '73–91MB' },
    { r: '台湾', n: 5, rtt: '73–128ms', spd: '73–80MB' },
    { r: '新加坡', n: 9, rtt: '49–63ms', spd: '58–83MB，2 个低于 25MB' },
    { r: '日本', n: 10, rtt: '200–219ms', spd: '64–84MB，1 个接近 0' },
    { r: '美国', n: 10, rtt: '158–165ms', spd: '45–68MB' },
    { r: '其他地区', n: 8, rtt: '104–445ms', spd: '马来西亚 11–12MB，其余 10MB 以下' },
  ] },
  guangnianti: { kind: 'ss5', nodes: 63, say: '香港、新加坡、日本节点在 70–96MB，比较整齐；美国节点多数只有 12–15MB', regs: [
    { r: '香港', n: 20, rtt: '25–30ms，1 个 151ms', spd: '73–96MB，1 个 43MB' },
    { r: '台湾', n: 5, rtt: '101–244ms', spd: '11–76MB，2 个约 11MB' },
    { r: '新加坡', n: 10, rtt: '63–72ms', spd: '87–96MB' },
    { r: '日本', n: 10, rtt: '76–101ms', spd: '71–90MB，1 个 15MB' },
    { r: '美国', n: 10, rtt: '160–164ms', spd: '多数 12–15MB，1 个 38MB，1 个约 1MB' },
    { r: '其他地区', n: 8, rtt: '194–343ms', spd: '0–27MB，3 个为 0 或接近 0' },
  ] },
  yifanyun: { kind: 'ss5', nodes: 55, say: '香港节点在 81–92MB，美国节点也有 61–82MB；新加坡和日本各有几个节点只有 30MB 左右', regs: [
    { r: '香港', n: 20, rtt: '16–24ms，1 个 101ms', spd: '81–92MB，1 个 43MB，1 个 0B' },
    { r: '台湾', n: 5, rtt: '69–121ms', spd: '26–83MB' },
    { r: '新加坡', n: 10, rtt: '54–59ms', spd: '29–89MB，4 个约 30MB' },
    { r: '日本', n: 10, rtt: '66–79ms，1 个 118ms', spd: '26–87MB' },
    { r: '美国', n: 10, rtt: '160–162ms', spd: '61–82MB' },
  ] },
  kexinyun: { kind: 'ss5', nodes: 55, say: '各地区速度都不高，香港 30–50MB，美国 11–20MB，日常浏览够用，下大文件会慢', regs: [
    { r: '香港', n: 20, rtt: '24–34ms，1 个 104ms', spd: '28–53MB' },
    { r: '台湾', n: 5, rtt: '117–238ms', spd: '22–27MB，1 个约 4MB' },
    { r: '新加坡', n: 10, rtt: '63–89ms', spd: '37–48MB' },
    { r: '日本', n: 10, rtt: '87–99ms，3 个约 200ms', spd: '21–43MB，2 个低于 6MB' },
    { r: '美国', n: 10, rtt: '170–176ms', spd: '11–20MB，1 个不到 1MB' },
  ] },
  sujie: { kind: 'ss5', nodes: 63, say: '香港、新加坡、日本、美国节点都在 40–60MB 一带，地区之间差距不大；台湾节点慢一些', regs: [
    { r: '香港', n: 20, rtt: '13–29ms', spd: '41–69MB，1 个 0B' },
    { r: '台湾', n: 5, rtt: '103–148ms', spd: '28–37MB' },
    { r: '新加坡', n: 10, rtt: '48–77ms', spd: '41–48MB，1 个约 7MB' },
    { r: '日本', n: 10, rtt: '78–86ms，3 个在 158–279ms', spd: '31–49MB' },
    { r: '美国', n: 10, rtt: '165–175ms', spd: '36–52MB' },
    { r: '其他地区', n: 8, rtt: '171–590ms', spd: '0–27MB' },
  ] },
  kuaili: { kind: 'vless9', nodes: 50, say: '香港节点速度高而且整齐，新加坡和日本依次下降，美国节点只有 9–14MB', regs: [
    { r: '香港', n: 15, rtt: '98–122ms，2 个约 200ms', spd: '505–551MB' },
    { r: '新加坡', n: 10, rtt: '90–125ms', spd: '146–420MB，1 个接近 0' },
    { r: '日本', n: 10, rtt: '131–146ms', spd: '107–190MB' },
    { r: '台湾', n: 5, rtt: '152–203ms，1 个 391ms', spd: '47–90MB' },
    { r: '美国', n: 10, rtt: '243–249ms', spd: '9–14MB' },
  ] },
  lingmao: { kind: 'ss5', nodes: 54, say: '香港节点延迟很低，但速度只有 20–30MB；新加坡节点反而快，在 65–71MB', regs: [
    { r: '香港', n: 20, rtt: '13–18ms，4 个在 80–203ms', spd: '18–33MB，1 个 0B' },
    { r: '美国', n: 10, rtt: '161–165ms，2 个超过 330ms', spd: '16–24MB' },
    { r: '日本', n: 9, rtt: '66–77ms，1 个 265ms', spd: '19–24MB' },
    { r: '新加坡', n: 10, rtt: '50–68ms，1 个 164ms', spd: '65–71MB，2 个低于 10MB' },
    { r: '台湾', n: 5, rtt: '128–181ms', spd: '11–63MB' },
  ] },
};
export const readOf = (slug: string) => SPEEDREAD[slug];
export const KIND = { ss5: 'MAI-TEST-BOT，珠海联通 5Gbps 后端', vless9: '喵速，珠海联通 9Gbps 后端' } as const;
