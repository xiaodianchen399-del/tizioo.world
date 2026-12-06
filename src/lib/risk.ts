// 风险等级：只按两样能核对的东西划分——开了多久、本站手里的资料全不全。
// 它不预测谁会跑路，只回答「第一次买应该多谨慎」。规则公开，改规则就改这里。
import type { Airport } from '../data/airports';
export type Risk = { level: '低' | '中' | '较高'; why: string; advice: string };
export function riskOf(a: Airport): Risk {
  const year = parseInt(a.founded) || 0;
  const own = a.dataFrom === 'own';
  const age = year ? 2026 - year : 0;
  if (year && age >= 3 && own) return { level: '低', why: `${year} 年开业，已运营 ${age} 年；本站有它的品牌资料${a.speedtest ? '和测速截图' : ''}`, advice: '按常规月付即可，用过一段时间可以考虑年付小包' };
  if (!year) return { level: '较高', why: '开业年份查不到；本站只有第三方资料', advice: '只买月付，不要预付长周期' };
  if (age <= 0) return { level: '较高', why: `${year} 年才开业，运营不到一年${own ? '' : '；本站只有第三方资料'}`, advice: '只买月付，至少用满两个月再考虑别的' };
  return { level: '中', why: age >= 3 ? `${year} 年开业，时间不短，但本站只有第三方资料` : `${year} 年开业，运营 ${age} 年${own ? '' : '；本站只有第三方资料'}`, advice: '先月付用一两个月，再决定要不要加码' };
}
