// One question of a round: the bar (mode, place, right so far), the question, then after an
// answer the verdict panel, and the answer controls (docked at the bottom on phones).
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { getSoundEnabled } from '../../utils/soundPref.js';
import { rightOf } from './rightOf.js';
import { modeName } from './modeName.js';
import { promptHtml } from './promptHtml.js';
import { controlsHtml } from './controlsHtml.js';
import { afterHtml } from './afterHtml.js';
import { soundNoteHtml } from './soundNoteHtml.js';

export function runHtml(run) {
  const q = run.qs[run.i];
  const right = run.qs.filter((x, i) => rightOf(x, run.got[i])).length;
  return `
      <div class="mm-run mc-run mc-${q.kind}">
        <div class="mm-hud"><span>${esc(modeName(run))}</span><span>${esc(t('mc.of', { n: run.i + 1, total: run.qs.length }))}</span><span>${esc(t('mc.rightSoFar', { n: right }))}</span></div>
        ${promptHtml(q, run)}
        ${q.kind === 'cipher' ? '' : soundNoteHtml(getSoundEnabled())}
        ${run.answered ? afterHtml(q, run) : ''}
        ${controlsHtml(q, run)}
      </div>`;
}
