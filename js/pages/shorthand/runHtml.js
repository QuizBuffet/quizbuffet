// One question, full screen: what round it is, the place in it and the right answers so far, the
// form (read) or the question, the answers or the pad, and after an answer the verdict and Next.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { strokeSvg } from './strokeSvg.js';
import { promptText } from './promptText.js';
import { choicesHtml } from './choicesHtml.js';
import { padHtml } from './padHtml.js';
import { afterHtml } from './afterHtml.js';

export function runHtml(run, store) {
  const q = run.qs[run.i];
  const title = run.unit ? t(`sh.unit.${run.unit}`) : t(`sh.mode.${run.mode}`);
  const shown = q.k === 'read' ? `<div class="sh-show">${strokeSvg(q.item, { label: t('sh.formLabel') })}</div>` : '';
  const body = q.k === 'write' ? padHtml(store.g, !!run.last) : choicesHtml(q, run.last);
  return `
      <div class="mm-run sh-run" data-k="${q.k}">
        <div class="mm-hud sh-hud"><span class="sh-title">${esc(title)}</span><span>${esc(t('sh.of', { n: run.i + 1, total: run.qs.length }))}</span><span>${esc(t('sh.score', { n: run.right }))}</span></div>
        <p class="sh-q">${esc(promptText(q))}</p>
        ${shown}
        ${body}
        ${run.last ? afterHtml(run) : ''}
      </div>`;
}
