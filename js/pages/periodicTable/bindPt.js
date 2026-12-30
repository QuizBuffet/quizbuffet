// The one set of listeners for #pt-app: buttons (data-act: start, mode, step, pick, cell, next,
// again, home, info), keys 1 to 4 for the choices, Enter for Next, Escape to leave full screen.
import { elementOf } from './elementOf.js';
import { factsHtml } from './factsHtml.js';
import { savePt } from './savePt.js';
import { renderPt } from './renderPt.js';
import { startRound } from './startRound.js';
import { answerPt } from './answerPt.js';
import { nextPt } from './nextPt.js';

function goHome(ctx) {
  ctx.run = null;
  ctx.view = 'home';
  renderPt(ctx, 'home');
}

function showInfo(ctx, btn) {
  const z = Number(btn.dataset.z);
  ctx.sel = z;
  for (const c of ctx.root.querySelectorAll('.pt-cell[aria-pressed]')) {
    const on = Number(c.dataset.z) === z;
    c.setAttribute('aria-pressed', String(on));
    c.classList.toggle('pt-sel', on);
  }
  ctx.root.querySelector('#pt-info').innerHTML = factsHtml(elementOf(z));
}

export function bindPt(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const b = e.target.closest('[data-act]');
    if (!b || !root.contains(b) || b.disabled) return;
    const act = b.dataset.act;
    if (act === 'start') startRound(ctx, 'mix');
    else if (act === 'mode') startRound(ctx, b.dataset.mode);
    else if (act === 'again') startRound(ctx, ctx.result.mode);
    else if (act === 'step') {
      ctx.store.step = Number(b.dataset.step);
      savePt(ctx.store);
      renderPt(ctx, 'none');
      root.querySelector(`[data-step="${ctx.store.step}"]`)?.focus({ preventScroll: true });
    }
    else if (act === 'pick' || act === 'cell') answerPt(ctx, Number(b.dataset.z));
    else if (act === 'next') nextPt(ctx);
    else if (act === 'info') showInfo(ctx, b);
    else if (act === 'home') goHome(ctx);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (!root.classList.contains('pt-full') || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    if (e.key === 'Escape') { e.preventDefault(); goHome(ctx); return; }
    if (ctx.view !== 'run') return;
    const answered = ctx.run.got[ctx.run.i] !== undefined;
    if (e.key === 'Enter' && answered && e.target.id !== 'pt-next') { e.preventDefault(); nextPt(ctx); return; }
    const n = Number(e.key);
    const picks = root.querySelectorAll('.pt-pick');
    if (!answered && picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
