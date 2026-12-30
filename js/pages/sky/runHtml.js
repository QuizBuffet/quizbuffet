// A round on screen: the bar (which round, question n of N, right so far) over the question.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { questionHtml } from './questionHtml.js';

export function runHtml(figs, run) {
  const q = run.qs[run.i];
  const title = run.mode === 'learn' ? t('sky.mode.learn', { n: run.step }) : t(`sky.mode.${run.mode}`);
  const right = run.got.filter((g, i) => g === run.qs[i].ans).length;
  return `
      <div class="sky-run">
        <div class="mm-hud sky-hud"><span>${esc(title)}</span><span>${esc(t('sky.of', { n: run.i + 1, total: run.qs.length }))}</span><span>${esc(t('sky.rightSoFar', { n: right }))}</span></div>
        ${questionHtml(figs, q, run.after)}
      </div>`;
}
