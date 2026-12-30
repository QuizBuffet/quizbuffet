// The one set of listeners for #sh-app: buttons (data-act), answers (data-pick), keys 1 to 4 for
// answers, Enter for Check or Next, Escape to leave the full screen.
import { saveSh } from './saveSh.js';
import { nextUnit } from './nextUnit.js';
import { renderSh } from './renderSh.js';
import { startRound } from './startRound.js';
import { recordAnswer } from './recordAnswer.js';
import { checkWrite } from './checkWrite.js';
import { nextQuestion } from './nextQuestion.js';
import { goHome } from './goHome.js';
import { openLearn } from './openLearn.js';

function act(ctx, b) {
  const a = b.dataset.act;
  if (a === 'start') { const u = nextUnit(ctx.store); if (u) openLearn(ctx, u.id); else startRound(ctx, 'review'); }
  else if (a === 'learn') openLearn(ctx, b.dataset.unit);
  else if (a === 'practice') startRound(ctx, 'lesson', b.dataset.unit);
  else if (a === 'read' || a === 'write') startRound(ctx, a);
  else if (a === 'again') { const r = ctx.result; startRound(ctx, r.unit ? 'lesson' : r.mode, r.unit); }
  else if (a === 'replay') renderSh(ctx, 'none');
  else if (a === 'check') checkWrite(ctx);
  else if (a === 'skipw') checkWrite(ctx, true);
  else if (a === 'clear') { ctx.pad.pts = []; renderSh(ctx, 'none'); }
  else if (a === 'guide') { ctx.store.g = !ctx.store.g; saveSh(ctx.store); renderSh(ctx, 'none'); }
  else if (a === 'next') nextQuestion(ctx);
  else if (a === 'home') goHome(ctx);
}

export function bindSh(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p) && !p.disabled) {
      const q = ctx.run.qs[ctx.run.i], i = Number(p.dataset.pick);
      recordAnswer(ctx, { ok: q.choices[i] === q.item, pick: i });
      return;
    }
    const b = e.target.closest('[data-act]');
    if (b && root.contains(b) && !b.disabled) act(ctx, b);
  });
  root.ownerDocument.addEventListener('keydown', e => {
    if (e.key === 'Escape' && root.classList.contains('sh-full') && !e.target.closest?.('.rq')) { goHome(ctx); return; }
    if (ctx.view !== 'run' || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('.rq')) return;
    if (e.key === 'Enter' && e.target.tagName !== 'BUTTON') {
      e.preventDefault();
      if (ctx.run.last) nextQuestion(ctx); else if (ctx.run.qs[ctx.run.i].k === 'write') checkWrite(ctx);
      return;
    }
    const n = Number(e.key);
    const picks = root.querySelectorAll('[data-pick]:not([disabled])');
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
