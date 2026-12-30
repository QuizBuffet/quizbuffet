// How tall a glyph is, from its data: "1 space above the line" or "3 spaces above the line,
// 2 below".
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { GLYPHS } from '../../data/spencerGlyphs.js';

export function heightText(id) {
  const [lo, hi] = GLYPHS[id].h;
  const up = t('dr.above', { count: hi, n: fmtNum(hi) });
  return lo < 0 ? t('dr.aboveBelow', { above: up, below: t('dr.below', { count: -lo, n: fmtNum(-lo) }) }) : up;
}
