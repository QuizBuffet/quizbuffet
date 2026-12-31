// Entry for the static /mental-math/ page (scripts/build-mental-math.mjs). The build drew the
// home view for a new visitor (buttons disabled); this fills it from qb_mm and makes it work.
// The book's lessons load only when Learn it is opened. See "Mental math" in CLAUDE.md.
import { mmSound } from './mmSound.js';
import { getMm } from './getMm.js';
import { renderMm } from './renderMm.js';
import { bindMm } from './bindMm.js';
import { bindMedals } from './bindMedals.js';
import { endChallenge } from './endChallenge.js';
import { takeRound } from './keepRound.js';
import { freshProblem } from './startChallenge.js';
import { loadRay } from './loadRay.js';

function initMentalMath() {
  const root = document.getElementById('mm-app');
  if (!root) return;
  const ctx = { root, store: getMm(), view: 'home', run: null, lessons: null, tick: 0 };
  ctx.onTimeUp = () => endChallenge(ctx);
  bindMm(ctx);
  bindMedals(root);
  root.classList.add('mm-on');
  const kept = takeRound();
  if (!kept) { renderMm(ctx, 'none'); return; }
  resume(ctx, kept);
}

// a reload in the middle of a round: back into it, full screen
function resume(ctx, kept) {
  ctx.view = kept.view; ctx.run = kept.run; ctx.result = kept.result;
  const run = ctx.run;
  if (kept.view === 'run' && run && run.kind === 'challenge') {
    if (run.deadline !== Infinity && Date.now() >= run.deadline) { endChallenge(ctx); return; }
    if (run.lock) { run.lock = false; run.last = null; run.cur = freshProblem(run.lv, run.used, run.endless, run.bonus); }
    else run.cur.t0 = Date.now();
    renderMm(ctx, 'top');
    if (run.deadline !== Infinity) {
      ctx.tick = setInterval(() => {
        const left = Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000));
        const el = document.getElementById('mm-clock');
        if (el) el.textContent = left;
        if (left > 0 && left <= 5 && left !== run.tickAt) { run.tickAt = left; mmSound('tick'); }
        if (left <= 0) { clearInterval(ctx.tick); ctx.onTimeUp(); }
      }, 250);
    }
    return;
  }
  // lesson sets and the lesson result need the book loaded
  if (run?.kind === 'lesson' || kept.result?.kind === 'lesson') {
    loadRay().then(l => { ctx.lessons = l; renderMm(ctx, 'top'); }, () => { ctx.view = 'home'; ctx.run = null; renderMm(ctx, 'none'); });
    return;
  }
  renderMm(ctx, 'top');
}

initMentalMath();
