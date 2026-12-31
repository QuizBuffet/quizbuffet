// The short mark inside a badge medal: digits, x5, 1K, or a few letters (mm.h.mark.*).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { MM_COUNTS } from '../../data/mentalMathCounts.js';

export function badgeMark(id) {
  const m = id.match(/^(combo|score|plays|streak)(\d+)$/);
  if (!m) return { first: '1', perfect: `${MM.SET}/${MM.SET}`, topic: t('mm.h.mark.topic'), book: String(MM_COUNTS.lessons.length), daily: t('mm.h.mark.daily') }[id] || '';
  const n = Number(m[2]);
  if (m[1] === 'combo') return `x${n}`;
  if (m[1] === 'streak') return t('mm.h.mark.days', { n });
  return n >= 1000 ? `${n / 1000}K` : fmtNum(n);
}
