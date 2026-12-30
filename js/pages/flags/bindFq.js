// The one set of listeners for #fq-app: buttons (data-act), mode and region picks, choices
// (data-pick, a tap is the answer), keys 1 to 4 and Enter for Next, Escape to leave full screen.
import { renderFq } from './renderFq.js';
import { startFq } from './startFq.js';
import { answerFq } from './answerFq.js';
import { nextFq } from './nextFq.js';

function home(ctx) { ctx.run = null; ctx.result = null; ctx.view = 'home'; renderFq(ctx); }

export function bindFq(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerFq(ctx, p.dataset.pick); return; }
    const m = e.target.closest('[data-mode]');
    if (m && root.contains(m)) { ctx.sel.mode = m.dataset.mode; renderFq(ctx, 'none'); root.querySelector(`[data-mode="${m.dataset.mode}"]`)?.focus(); return; }
    const b = e.target.closest('[data-act]');
    const r = e.target.closest('[data-region]');
    if (r && root.contains(r) && !b) { ctx.sel.region = r.dataset.region; renderFq(ctx, 'none'); root.querySelector(`[data-region="${r.dataset.region}"]`)?.focus(); return; }
    if (!b || !root.contains(b)) return;
    const act = b.dataset.act;
    if (act === 'start' || act === 'again') startFq(ctx);
    else if (act === 'step') { ctx.sel.region = b.dataset.region; startFq(ctx); }
    else if (act === 'next') nextFq(ctx);
    else if (act === 'home') home(ctx);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (!root.classList.contains('fq-full') || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    if (e.key === 'Escape') { home(ctx); return; }
    if (ctx.view !== 'run') return;
    if (e.key === 'Enter' && ctx.run.last && e.target.id !== 'fq-next') { e.preventDefault(); nextFq(ctx); return; }
    const picks = root.querySelectorAll('.fq-choice:not([disabled])');
    const n = Number(e.key);
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
