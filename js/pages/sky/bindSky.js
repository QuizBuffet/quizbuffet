// The one set of listeners for #sky-app: buttons (data-act), choice picks (data-pick, a tap is
// the answer), a tap on the figure in Find the star (the nearest star; a focused star answers
// with Enter or Space), keys 1 to 4 for choices, Enter for Next, Escape to leave a round.
import { renderSky } from './renderSky.js';
import { startSky } from './startSky.js';
import { answerSky } from './answerSky.js';
import { nextSky } from './nextSky.js';
import { starAt } from './starAt.js';

function home(ctx) {
  ctx.run = null;
  ctx.view = 'home';
  renderSky(ctx);
}

export function bindSky(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerSky(ctx, Number(p.dataset.pick)); return; }
    const svg = e.target.closest('.sky-tap');
    if (svg && ctx.run && !ctx.run.after) {
      const i = starAt(svg, ctx.figs[ctx.run.qs[ctx.run.i].fi], e.clientX, e.clientY);
      if (i !== null) answerSky(ctx, i);
      return;
    }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'start') startSky(ctx, 'learn');
    else if (act === 'mode') startSky(ctx, b.dataset.mode);
    else if (act === 'again' || act === 'retry') startSky(ctx, ctx.lastMode || 'learn');
    else if (act === 'next') nextSky(ctx);
    else if (act === 'home') home(ctx);
  });
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('sky-full') && !e.target.closest?.('.rq')) home(ctx);
  });
  root.addEventListener('keydown', e => {
    if (e.ctrlKey || e.metaKey || e.altKey) return;
    if (ctx.view !== 'run' || e.target.closest?.('.rq')) return;
    const st = e.target.closest?.('[data-star]');
    if (st && (e.key === 'Enter' || e.key === ' ') && !ctx.run.after) { e.preventDefault(); answerSky(ctx, Number(st.dataset.star)); return; }
    const picks = root.querySelectorAll('[data-pick]:not([disabled])');
    const n = Number(e.key);
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
