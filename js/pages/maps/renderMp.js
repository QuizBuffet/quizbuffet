// Draws the current view into #mp-app (home, question, result, load error). A round and its result
// play full screen (#mp-app.mp-full, html.mm-lock stops the page scrolling) with a round X to leave;
// the map gets its view, tap circles and pointer handling after it is in the page.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { runHtml } from './runHtml.js';
import { resultHtml } from './resultHtml.js';
import { ringIds } from './ringIds.js';
import { paintMap } from './paintMap.js';
import { bindMap } from './bindMap.js';
import { viewOn, clampView } from './viewBox.js';
import { answerFind } from './answerFind.js';

export function renderMp(ctx) {
  const v = ctx.view;
  const ids = v === 'run' ? ringIds(ctx) : null;
  const html = v === 'run' ? runHtml(ctx, ids)
    : v === 'result' ? resultHtml(ctx)
      : v === 'err' ? `<div class="mm-err"><p>${esc(t('mp.loadErr'))}</p><button type="button" class="mm-btn mm-btn-gold" data-act="home">${esc(t('mp.home'))}</button></div>`
        : homeHtml(ctx.store, true);
  const full = v === 'run' || v === 'result';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x" data-act="home" aria-label="${esc(t('mp.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('mp-full', full);
  document.documentElement.classList.toggle('mm-lock', full);
  if (full) ctx.root.scrollTop = 0;
  if (v !== 'run') return;
  const run = ctx.run, svg = ctx.root.querySelector('.mp-map');
  const r = svg.getBoundingClientRect(), aspect = r.width / Math.max(1, r.height);
  if (!run.view) {
    run.view = run.mode === 'name' ? viewOn(run.map.shapes.find(s => s.id === run.qs[run.i].id).b, run.map, aspect)
      : clampView({ cx: run.map.w / 2, cy: run.map.h / 2, z: 1 }, run.map, aspect);
  }
  const paint = () => paintMap(svg, run, ids);
  ctx.paint = paint;
  paint();
  bindMap(svg, run, paint, id => answerFind(ctx, id));
  const focus = ctx.root.querySelector('#mp-next') || ctx.root.querySelector('.mp-c');
  focus?.focus({ preventScroll: true });
}
