// The one set of listeners for #an-app: buttons (data-act, data-plate, data-mode), Name it picks
// (data-pick), taps on the drawing in Find it, keys 1 to 4, Escape to leave, and resize.
import { renderAn } from './renderAn.js';
import { startRound } from './startRound.js';
import { answerFind } from './answerFind.js';
import { answerName } from './answerName.js';
import { nextQ } from './nextQ.js';
import { fitFig } from './fitFig.js';
import { ANATOMY } from '../../data/anatomy.js';

function goHome(ctx) {
  ctx.run = null;
  ctx.view = 'home';
  renderAn(ctx, 'home');
}

export function bindAn(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const fig = e.target.closest('.an-fig.an-tapme');
    if (fig && root.contains(fig)) {
      const r = fig.getBoundingClientRect();
      answerFind(ctx, (e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
      return;
    }
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerName(ctx, Number(p.dataset.pick)); return; }
    const m = e.target.closest('[data-mode]');
    if (m && root.contains(m)) { ctx.mode = m.dataset.mode; renderAn(ctx, 'none'); return; }
    const pl = e.target.closest('[data-plate]');
    if (pl && root.contains(pl)) { startRound(ctx, pl.dataset.plate); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'start') startRound(ctx, ANATOMY.START);
    else if (act === 'next') nextQ(ctx);
    else if (act === 'again') startRound(ctx, ctx.result.plate, ctx.result.mode);
    else if (act === 'home') goHome(ctx);
  });
  document.addEventListener('keydown', e => {
    if (!root.classList.contains('an-full') || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.key === 'Escape' && !e.target.closest?.('.rq')) { goHome(ctx); return; }
    if (ctx.view !== 'run' || ctx.run?.last || e.target.closest?.('.rq')) return;
    const picks = root.querySelectorAll('[data-pick]');
    const n = Number(e.key);
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
  addEventListener('resize', () => fitFig(root));
}
