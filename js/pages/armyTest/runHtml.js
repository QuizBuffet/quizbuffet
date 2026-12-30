// One question on the clock: part, place, time left, the question and its answer controls, Skip.
// No right or wrong is shown until the end, as on the Army's paper test.
import { t } from '../../i18n/t.js';
import { AT } from '../../data/armyTest.js';
import { esc } from '../mentalMath/esc.js';
import { promptHtml } from './promptHtml.js';
import { choicesHtml } from './choicesHtml.js';

export function runHtml(run) {
  const part = AT.PARTS[run.pi], p = run.parts[run.pi];
  const item = p.items[run.qi];
  const left = Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000));
  return `
      <div class="mm-run at-run">
        <div class="mm-hud at-hud"><span>${esc(t(`at.part.${part.id}`))}</span><span>${esc(t('at.of', { n: run.qi + 1, total: p.items.length }))}</span><span class="at-clock"><span class="mm-sr">${esc(t('at.timeLeft'))}</span><b id="at-clock">${left}</b> s</span></div>
        ${promptHtml(part.id, item)}
        ${choicesHtml(part.id, item)}
        <div class="mm-row"><button type="button" class="mm-link" data-act="skip">${esc(t('at.skip'))}</button></div>
      </div>`;
}
