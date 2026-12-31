// What a round teaches now (mentalMathLadder.js): "Times 11" at level 24, "Everything mixed" from 72 on,
// or the name of a bonus round.
import { t } from '../../i18n/t.js';
import { LADDER } from '../../data/mentalMathLadder.js';

export function levelName(lv, bonus) {
  const row = LADDER[lv - 1];
  return bonus ? t(`mm.lvn.${bonus}`) : row ? t(`mm.lvn.${row[0]}`, { n: (row[3] || []).join(', ') }) : t('mm.lvn.mixed');
}
