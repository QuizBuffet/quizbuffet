// One answer (or Skip) in the challenge. Right: points = the problem's level points times the
// combo multiplier, the combo grows, and every MM.STEP right answers raise the level. Wrong or
// skipped: the combo resets, the level drops one, and the fix shows for MM.WRONG_MS before the
// next problem. Problems keep coming until the clock runs out.
import { MM } from '../../data/mentalMath.js';
import { comboX } from './comboX.js';
import { freshProblem } from './startChallenge.js';
import { renderMm } from './renderMm.js';

export function answerChallenge(ctx, value, skip = false) {
  const run = ctx.run;
  if (run.lock || Date.now() >= run.deadline) return;
  const p = run.cur;
  const ok = !skip && value === p.a;
  if (ok) {
    run.combo += 1; run.right += 1; run.up += 1;
    run.bestCombo = Math.max(run.bestCombo, run.combo);
    const pts = MM.POINTS[p.lv - 1] * comboX(run.combo);
    run.score += pts;
    run.last = { ok, p, pts };
    if (run.up >= MM.STEP && run.lv < 4) { run.lv += 1; run.up = 0; }
    run.cur = freshProblem(run.lv, run.used);
    renderMm(ctx, 'input');
    return;
  }
  run.combo = 0; run.wrong += 1; run.up = 0;
  run.lv = Math.max(1, run.lv - 1);
  run.last = { ok: false, skip, p };
  run.lock = true;
  renderMm(ctx, 'none');
  const box = ctx.root.querySelector('#mm-in');
  if (box) { box.disabled = true; box.value = skip ? '' : String(value ?? ''); }
  setTimeout(() => {
    if (ctx.run !== run || Date.now() >= run.deadline) return;
    run.lock = false;
    run.cur = freshProblem(run.lv, run.used);
    renderMm(ctx, 'input');
  }, MM.WRONG_MS);
}
