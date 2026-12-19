// The game bar's status during a round: "Term 3 of 10", score, streak and, while a term is
// being solved, a count-up clock (aria-hidden; the points rule is in the intro). Returns HTML.
import { t } from '../../../i18n/t.js';
import { fmtNum } from '../../../i18n/fmtNum.js';

export function scrInfo(s) {
  if (s.status !== 'play') return '';
  const clock = s.cur?.state === 'play' ? '<span class="scr-stat scr-clock" aria-hidden="true"></span>' : '';
  return `<span class="scr-stat">${t('scr.progress', { n: fmtNum(s.i + 1), total: fmtNum(s.keys.length) })}</span>
    <span class="scr-stat">${t('scr.score', { n: fmtNum(s.score) })}</span>
    <span class="scr-stat">${t('scr.streak', { n: fmtNum(s.streak) })}</span>${clock}`;
}
