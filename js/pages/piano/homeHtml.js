// The home view: one big Start (it plays the player's current step), the steps passed, the pass
// rule, and the 15 steps in Beyer's order, each open one playable. The build draws it too, for a
// new visitor, with every button disabled until js/pages/piano/initPiano.js runs.
import { t } from '../../i18n/t.js';
import { PN } from '../../data/piano.js';
import { esc } from '../mentalMath/esc.js';

export function homeHtml(store, ready) {
  const dis = ready ? '' : ' disabled';
  const cur = Math.min(store.step, PN.STEPS.length);
  const passed = Object.keys(store.passed).length;
  const steps = PN.STEPS.map(s => {
    const done = store.passed[s.n], open = s.n <= store.step;
    const status = done ? t('pn.passed') : open ? t('pn.open') : t('pn.locked', { n: s.n - 1 });
    const best = store.best[s.n] != null ? ` <span class="pn-sbest">${esc(t('pn.bestStep', { right: store.best[s.n], total: PN.ROUND }))}</span>` : '';
    const btn = open ? `<button type="button" class="mm-btn${done ? '' : ' mm-btn-gold'}" data-act="step" data-step="${s.n}"${dis}>${esc(t(done ? 'pn.again' : 'pn.play'))}</button>` : '';
    return `<li class="pn-step${done ? ' pn-done' : open ? ' pn-open' : ' pn-lock'}"><span class="pn-sn">${s.n}</span><span class="pn-st"><b>${esc(t(`pn.step.${s.n}`))}</b><span>${esc(status)}${best}</span></span>${btn}</li>`;
  }).join('');
  return `
      <div class="mm-big pn-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${dis}><span class="mm-bigt">${esc(t('pn.start'))}</span><span class="mm-bigs">${esc(t('pn.startSub', { n: cur, title: t(`pn.step.${cur}`) }))}</span></button></div>
      <p class="pn-meta">${esc(t('pn.passedCount', { n: passed, total: PN.STEPS.length }))}</p>
      <p class="pn-rule">${esc(t('pn.rule', { round: PN.ROUND, right: PN.PASS_RIGHT, run: PN.PASS_RUN }))}</p>
      <h2 class="mm-h pn-h">${esc(t('pn.stepsTitle'))}</h2>
      <ol class="pn-steps">${steps}</ol>`;
}
