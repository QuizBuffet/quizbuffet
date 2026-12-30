// The one set of listeners for #mp-app: buttons (data-act: start with data-mode, next, zoom, home),
// Name it picks (data-pick), Escape to leave full screen, Enter for Next, keys 1 to 4 for picks.
import { renderMp } from './renderMp.js';
import { startRound } from './startRound.js';
import { answerName } from './answerName.js';
import { nextQ } from './nextQ.js';
import { clampView } from './viewBox.js';

function zoom(ctx, act) {
  const run = ctx.run, svg = ctx.root.querySelector('.mp-map');
  if (!run || !svg) return;
  const r = svg.getBoundingClientRect(), aspect = r.width / Math.max(1, r.height);
  const z = act === 'zfit' ? 1 : act === 'zin' ? run.view.z * 1.6 : act === 'zout' ? run.view.z / 1.6 : run.view.z;
  run.view = clampView({ ...run.view, z }, run.map, aspect);
  ctx.paint?.();
}

function home(ctx) {
  ctx.run = null;
  ctx.view = 'home';
  renderMp(ctx);
}

export function bindMp(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerName(ctx, p.dataset.pick); return; }
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'start') startRound(ctx, b.dataset.mode);
    else if (act === 'next') nextQ(ctx);
    else if (act === 'zin' || act === 'zout' || act === 'zfit') zoom(ctx, act);
    else if (act === 'home') home(ctx);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('mp-full') && !e.target.closest?.('.rq')) { home(ctx); return; }
    if (ctx.view !== 'run' || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    const run = ctx.run;
    if (e.key === 'Enter' && run.got[run.i] != null && e.target.id !== 'mp-next') { e.preventDefault(); nextQ(ctx); return; }
    const n = Number(e.key);
    const picks = root.querySelectorAll('[data-pick]:not([disabled])');
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
  addEventListener('resize', () => { if (ctx.view === 'run') zoom(ctx, 'none'); });
}
