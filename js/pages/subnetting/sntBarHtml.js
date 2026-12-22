// The score line (right of answered, streak, best streak for this drill) and, for drills that
// can be typed, the Typing / Choices switch.
import { t } from '../../i18n/t.js';
import { SNT_DRILLS } from './sntDrills.js';

export function sntBarHtml(ctx) {
  const s = ctx.score[ctx.drill];
  const typing = SNT_DRILLS.find(d => d.id === ctx.drill).typing;
  const mode = ctx.mode[ctx.drill];
  const btn = m => `<button type="button" class="snt-mode" data-mode="${m}" aria-pressed="${mode === m}">${t(m === 'type' ? 'snt.modeType' : 'snt.modePick')}</button>`;
  return `<div class="snt-bar">
    <p class="snt-score"><span>${t('snt.score', { correct: s.correct, answered: s.answered })}</span> <span>${t('snt.streak', { count: s.streak })}</span> <span>${t('snt.best', { count: ctx.best[ctx.drill] || 0 })}</span></p>
    ${typing ? `<div class="snt-modes" role="group" aria-label="${t('snt.answerBy')}"><span class="snt-modes-label" aria-hidden="true">${t('snt.answerBy')}</span>${btn('type')}${btn('pick')}</div>` : ''}
  </div>`;
}
