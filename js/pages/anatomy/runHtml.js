// One question: the drawing, the prompt (Find it: a name to tap; Name it: a marked spot), the
// answer controls pinned at the bottom, and after the answer the verdict and Next.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { plateOf } from './plateOf.js';
import { partName } from './partName.js';
import { boldIn } from './boldIn.js';
import { figHtml } from './figHtml.js';
import { marksOf } from './marksOf.js';
import { choicesHtml } from './choicesHtml.js';
import { verdictHtml } from './verdictHtml.js';

export function runHtml(run) {
  const plate = plateOf(run.plate);
  const ask = run.order[run.qi];
  const find = run.mode === 'find';
  const prompt = find ? boldIn(t('an.findPrompt', { part: partName(ask) }), partName(ask)) : esc(t('an.namePrompt'));
  const hint = find ? t('an.findHint') : t('an.keysHint');
  const foot = `${find ? '' : choicesHtml(run)}${run.last ? verdictHtml(run) : `<p class="an-hint${find ? '' : ' an-khint'}">${esc(hint)}</p>`}`;
  return `<div class="an-run">
      <div class="an-hud"><span class="an-hud-p">${esc(t(`an.plate.${plate.id}`))}</span><span>${esc(t('an.qOf', { n: run.qi + 1, total: run.order.length }))}</span><span>${esc(t('an.rightN', { n: run.right }))}</span></div>
      <p class="an-q" id="an-q" tabindex="-1">${prompt}</p>
      <div class="an-stage">${figHtml(plate, marksOf(run), { tap: find && !run.last })}</div>
      <div class="an-foot an-foot-${run.mode}">${foot}</div>
    </div>`;
}
