// The start view: one big Start for the player's step (its figures named), the three ways to
// practice, and the steps of the beginner list. The build draws it too, with the buttons disabled.
import { t } from '../../i18n/t.js';
import { SKY } from '../../data/sky.js';
import { SKY_FIGS } from '../../data/skyFigures.js';
import { esc } from '../mentalMath/esc.js';
import { figName } from './figName.js';
import { stepCount } from './stepCount.js';

const off = ready => (ready ? '' : ' disabled');

export function homeHtml(store, ready) {
  const steps = stepCount(SKY_FIGS.length);
  const step = Math.min(store.step || 1, steps + 1);
  const names = n => SKY_FIGS.slice((n - 1) * SKY.STEP, n * SKY.STEP).map(f => `${figName(f)}${f.kind === 'ast' ? ` (${t('sky.asterism')})` : ''}`).join(', ');
  const sub = step > steps ? t('sky.startDone', { n: SKY_FIGS.length }) : t('sky.startSub', { n: step, total: steps, names: names(step) });
  const mode = m => `<button type="button" class="mm-bigbtn" data-act="mode" data-mode="${m}"${off(ready)}><span class="mm-bigt">${esc(t(`sky.mode.${m}`))}</span><span class="mm-bigs">${esc(t(`sky.mode.${m}Sub`))}</span></button>`;
  const list = Array.from({ length: steps }, (_, i) => {
    const n = i + 1;
    const st = n < step ? 'sky-passed' : n === step ? 'sky-now' : 'sky-later';
    const tag = n < step ? t('sky.stepPassed') : n === step ? t('sky.stepNow') : '';
    return `<li class="${st}"><b>${esc(t('sky.stepN', { n }))}</b>${tag ? ` <span class="sky-tag">${esc(tag)}</span>` : ''}<span class="sky-names">${esc(names(n))}</span></li>`;
  }).join('');
  const best = store.best?.learn != null ? `<p class="sky-best">${esc(t('sky.best', { right: store.best.learn, total: SKY.ROUND }))}</p>` : '';
  return `
      <div class="mm-big"><button type="button" class="mm-bigbtn mm-go" data-act="start"${off(ready)}><span class="mm-bigt">${esc(t('sky.start'))}</span><span class="mm-bigs">${esc(sub)}</span></button></div>
      ${best}
      <h2 class="sky-h">${esc(t('sky.modesTitle'))}</h2>
      <div class="sky-modes">${SKY.MODES.map(mode).join('')}</div>
      <h2 class="sky-h">${esc(t('sky.stepsTitle'))}</h2>
      <ol class="sky-steps">${list}</ol>
      <p class="sky-rule">${esc(t('sky.passRule', { pass: SKY.PASS, round: SKY.ROUND }))}</p>`;
}
