// The card table's top bar pills: during a round the score (a yellow star circle, the points)
// and the combo (the next Knew it's multiplier, then the Knew it in a row); none on the intro and
// round-done screens. A grade that scored makes the score pill pop (no motion when reduced).
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { flashPill } from './flashPill.js';
import { comboMult } from './comboMult.js';
import { STAR } from './flashIcons.js';

export function setFlashTop(el, s) {
  if (!s) { el.innerHTML = ''; return; }
  const pop = s.gain && s.i > 0 ? ' flc-pop' : '';
  el.innerHTML = `${flashPill(STAR, `<b>${fmtNum(s.score || 0)}</b> ${t('flash.pts')}`, 'yellow', `flc-pill-score${pop}`)}${flashPill(`×${fmtNum(comboMult(s.combo))}`, `<b>${fmtNum(s.combo || 0)}</b> ${t('flash.combo')}`, 'indigo', 'flc-pill-combo')}`;
  s.gain = 0;
}
