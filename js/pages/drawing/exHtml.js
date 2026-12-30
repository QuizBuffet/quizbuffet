// One of Ruskin's scored exercises in play: what to do (our words), the outline or letter to copy
// beside it, the paper (filled in by layoutStage.js), the result once checked, the buttons.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { exInfo } from './exInfo.js';
import { shapeSvg } from './shapeSvg.js';
import { exResultHtml } from './exResultHtml.js';

export function exHtml(ctx) {
  const { ex, list, variant } = exInfo(ctx.cur);
  const copy = ex.kind === 'outline' ? `<div class="dr-copy"><span class="mm-lab">${esc(t('dr.copyThis'))}</span>${shapeSvg(variant, 76)}</div>`
    : ex.kind === 'letter' ? `<div class="dr-copy"><span class="mm-lab">${esc(t('dr.copyThis'))}</span><span class="dr-letter" aria-hidden="true">${variant}</span></div>` : '';
  const other = list.length > 1 && !ctx.result ? `<button type="button" class="mm-link" data-act="variant">${esc(t(ex.kind === 'outline' ? 'dr.otherShape' : 'dr.otherLetter'))}</button>` : '';
  const btns = ctx.result
    ? `<button type="button" class="mm-btn" data-act="again">${esc(t('dr.again'))}</button><button type="button" class="mm-btn mm-btn-gold" data-act="home" id="dr-next">${esc(t('dr.done'))}</button>`
    : `<button type="button" class="mm-btn" data-act="clear">${esc(t('dr.clear'))}</button><button type="button" class="mm-btn mm-btn-gold" data-act="check">${esc(t('dr.check'))}</button>`;
  return `
    <div class="dr-play">
      <div class="dr-head dr-head-ex">
        <div><p class="mm-kick">${esc(t('dr.exNum', { n: ex.n }))}</p>
        <h2 class="dr-h" tabindex="-1">${esc(t(`dr.ex.${ex.id}`))}</h2>
        <p class="dr-made">${esc(t(`dr.do.${ex.id}`, { letter: variant || '' }))} ${other}</p></div>
        ${copy}
      </div>
      <div class="dr-stage"><div class="dr-paper" data-kind="${ex.kind}"><canvas></canvas><canvas class="dr-live" aria-label="${esc(t('dr.padLabel'))}"></canvas></div></div>
      <div class="dr-res" aria-live="polite">${ctx.result ? exResultHtml(ctx) : `<p class="dr-how">${esc(t(ctx.empty ? 'dr.empty' : `dr.hint.${ex.id}`))}</p>`}</div>
      <div class="dr-ctl">${btns}</div>
    </div>`;
}
