// One stat pill of the card table: a number in a coloured circle (tone: yellow, white, peri,
// indigo, cream) and its label. extra adds a class (flc-pill-combo, ...).
import { fmtNum } from '../../../i18n/fmtNum.js';

export function flashPill(n, label, tone, extra = '') {
  const num = typeof n === 'number' ? fmtNum(n) : n;
  return `<span class="flc-pill ${extra}"><b class="flc-num flc-num-${tone}">${num}</b><span>${label}</span></span>`;
}
