// The game's home view (also drawn by the build with an empty store and ready false, so the
// script's first draw moves nothing): one big Start at the player's step, the step chips, the four
// ways to practice, this device's best, then Explore the table (tap a cell, its facts show below).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { PT } from '../../data/periodicTable.js';
import { esc } from '../mentalMath/esc.js';
import { elementOf } from './elementOf.js';
import { rangeText } from './rangeText.js';
import { tableHtml } from './tableHtml.js';
import { legendHtml } from './legendHtml.js';
import { factsHtml } from './factsHtml.js';

export function homeHtml(store, ready, sel = 0) {
  const off = ready ? '' : ' disabled';
  const steps = PT.STEPS.map((n, i) => `<button type="button" class="pt-chip" data-act="step" data-step="${i + 1}" aria-pressed="${store.step === i + 1}"${off}><b>${esc(t('pt.stepChip', { step: i + 1 }))}</b><span>${esc(rangeText(i + 1))}</span></button>`).join('');
  const modes = PT.MODES.map(m => `<button type="button" class="mm-bigbtn pt-mode" data-act="mode" data-mode="${m}"${off}><span class="mm-bigt">${esc(t(`pt.mode.${m}`))}</span><span class="mm-bigs">${esc(t(`pt.modeSub.${m}`))}</span></button>`).join('');
  const best = store.best.mix ? `<p class="pt-best">${esc(t('pt.best', { right: fmtNum(store.best.mix), total: PT.ROUND }))}</p>` : '';
  return `
      <div class="mm-big"><button type="button" class="mm-bigbtn mm-go" data-act="start"${off}><span class="mm-bigt">${esc(t('pt.start'))}</span><span class="mm-bigs">${esc(t('pt.startSub', { n: PT.ROUND, step: store.step, range: rangeText(store.step) }))}</span></button></div>
      ${best}
      <div class="pt-steps" role="group" aria-label="${esc(t('pt.stepsLabel'))}">${steps}</div>
      <p class="pt-note">${esc(t('pt.stepNote', { pass: PT.PASS, total: PT.ROUND }))}</p>
      <h2 class="mm-h pt-h">${esc(t('pt.modesTitle'))}</h2>
      <div class="pt-modes">${modes}</div>
      <h2 class="mm-h pt-h">${esc(t('pt.exploreTitle'))}</h2>
      ${tableHtml({ ready, act: 'info', sel })}
      ${legendHtml()}
      <div class="pt-info" id="pt-info" aria-live="polite">${sel ? factsHtml(elementOf(sel)) : `<p class="pt-note">${esc(t('pt.exploreHint'))}</p>`}</div>
      <p class="mm-note">${esc(t('pt.saved'))}</p>`;
}
