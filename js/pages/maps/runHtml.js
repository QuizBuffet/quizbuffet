// One question on screen (full screen): the mode, the place in the round and the right answers so
// far, the question, the map with zoom buttons, and the answer panel pinned under it.
import { t } from '../../i18n/t.js';
import { MAPS } from '../../data/maps.js';
import { esc } from '../mentalMath/esc.js';
import { mapSvgHtml } from './mapSvgHtml.js';
import { panelHtml } from './panelHtml.js';
import { placeName } from './placeName.js';

export function runHtml(ctx, ids) {
  const run = ctx.run, q = run.qs[run.i];
  const ask = run.mode === 'name' ? esc(t('mp.whichCountry'))
    : esc(t(run.mode === 'us' ? 'mp.findState' : 'mp.findCountry', { name: '\u0000' })).replace('\u0000', `<b>${esc(placeName(ctx.data, q.id))}</b>`);
  const zb = (act, label, sym) => `<button type="button" class="mp-zb" data-act="${act}" aria-label="${esc(t(label))}"><span aria-hidden="true">${sym}</span></button>`;
  return `
      <div class="mp-run">
        <div class="mm-hud mp-hud"><span>${esc(t(`mp.mode.${run.mode}`))}</span><span>${esc(t('mp.of', { n: run.i + 1, total: run.qs.length }))}</span><span>${esc(t('mp.rightSoFar', { n: run.right, total: MAPS.ROUND }))}</span></div>
        <p class="mp-ask" id="mp-ask">${ask}</p>
        <div class="mp-stage">${mapSvgHtml(run, ids)}
          <div class="mp-zoom">${zb('zin', 'mp.zoomIn', '+')}${zb('zout', 'mp.zoomOut', '&#8722;')}${zb('zfit', 'mp.zoomFit', '&#10530;')}</div>
        </div>
        <div class="mp-panel" id="mp-panel">${panelHtml(ctx)}</div>
      </div>`;
}
