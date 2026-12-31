// What a challenge round shows under the question once it is answered. Right: "Correct!" with a
// gold chip of the real points and how close the x2 combo is. Wrong or skipped: the answer, the
// worked line and the quick trick for that problem (problemTrick), as before the redesign.
import { fmtBig } from './fmtBig.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { exprText } from './exprText.js';
import { problemTrick } from './problemTrick.js';
import { comboX } from './comboX.js';
import { fmtSecs } from './fmtSecs.js';

export function gameAfterHtml(run) {
  const l = run.last;
  if (!l) return '';
  const unit = l.p.u ? ` ${esc(l.p.u)}` : '';
  if (l.ok) {
    // how far the next step of the climbing multiplier is (x2 at 3 in a row, x3 at 6, no cap)
    const x = comboX(run.combo);
    const left = MM.COMBO_AT - (run.combo % MM.COMBO_AT);
    const near = t('mm.g.near', { count: left, n: fmtNum(left), x: x + 1 });
    const combo = x > 1 ? `${t('mm.g.hot', { n: fmtNum(run.combo), x })} ${near}` : near;
    return `<p class="mg-yes"><span>${esc(t('mm.g.correct'))}</span> <b class="mg-chip" title="+${fmtNum(l.pts)}">+${fmtBig(l.pts).text}</b></p>
          <p class="mg-speed">${esc(l.sp > 1 ? t('mm.g.speed', { s: fmtSecs(l.secs), x: fmtNum(l.sp) }) : t('mm.g.secs', { s: fmtSecs(l.secs || 0) }))}</p>
          <p class="mg-near${x > 1 ? ' mg-hotline' : ''}">${esc(combo)}</p>`;
  }
  const tr = problemTrick(l.p);
  const trick = tr ? `<div class="mg-trick"><p class="mg-lab">${esc(t(`mm.trick.${tr.key}`))}</p><ol>${tr.steps.map(st => `<li>${esc(st)}</li>`).join('')}</ol></div>` : '';
  return `<p class="mg-no">${esc(l.skip ? t('mm.skipped') : t('mm.wrong'))} ${esc(t('mm.answerIs', { a: fmtNum(l.p.a) }))}${unit}</p>
          <p class="mg-work"><span class="mg-lab">${esc(t('mm.worked'))}</span> ${esc(exprText(l.p.x))}${unit}</p>${trick}`;
}
