// What a challenge round shows under the question once it is answered. Right: "Correct!" with a
// gold chip of the real points and how close the x2 combo is. Wrong or skipped: the answer, the
// worked line and the quick trick for that problem (trickFor), as before the redesign.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { exprText } from './exprText.js';
import { trickFor } from './trickFor.js';

export function gameAfterHtml(run) {
  const l = run.last;
  if (!l) return '';
  const unit = l.p.u ? ` ${esc(l.p.u)}` : '';
  if (l.ok) {
    const left = MM.COMBO_AT - run.combo;
    const combo = left > 0
      ? t('mm.g.near', { count: left, n: fmtNum(left), x: MM.COMBO_X })
      : t('mm.g.hot', { n: fmtNum(run.combo), x: MM.COMBO_X });
    return `<p class="mg-yes"><span>${esc(t('mm.g.correct'))}</span> <b class="mg-chip">+${fmtNum(l.pts)}</b></p>
          <p class="mg-near${left > 0 ? '' : ' mg-hotline'}">${esc(combo)}</p>`;
  }
  const tr = trickFor(l.p.x);
  const trick = tr ? `<div class="mg-trick"><p class="mg-lab">${esc(t(`mm.trick.${tr.key}`))}</p><ol>${tr.steps.map(st => `<li>${esc(st)}</li>`).join('')}</ol></div>` : '';
  return `<p class="mg-no">${esc(l.skip ? t('mm.skipped') : t('mm.wrong'))} ${esc(t('mm.answerIs', { a: fmtNum(l.p.a) }))}${unit}</p>
          <p class="mg-work"><span class="mg-lab">${esc(t('mm.worked'))}</span> ${esc(exprText(l.p.x))}${unit}</p>${trick}`;
}
