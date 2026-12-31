// One answer (or Skip) in the challenge. Right: points = the problem's level points times the
// combo multiplier, the combo grows, and every stepFor(level) right answers raise the level. Wrong or
// skipped: the combo resets, the level drops one, and the fix stays until Next (a right answer
// holds for MM.RIGHT_MS, then the next problem comes by itself, or at once on Next). Problems keep coming until the clock runs out.
import { mmSound } from './mmSound.js';
import { stepFor } from './stepFor.js';
import { MM } from '../../data/mentalMath.js';
import { comboX } from './comboX.js';
import { speedX } from './speedX.js';
import { levelPoints } from './levelPoints.js';
import { notePoints } from './notePoints.js';
import { freshProblem } from './startChallenge.js';
import { renderMm } from './renderMm.js';
import { keepPlay } from './keepPlay.js';
import { topLevel } from './topLevel.js';

export function answerChallenge(ctx, value, skip = false) {
  const run = ctx.run;
  if (run.lock || Date.now() >= run.deadline) return;
  const p = run.cur;
  const ok = !skip && value === p.a;
  if (ok) {
    run.combo += 1; run.right += 1; run.up += 1;
    run.bestCombo = Math.max(run.bestCombo, run.combo);
    // points compound: the level's points x the combo multiplier x the speed multiplier
    const secs = (Date.now() - (p.t0 || Date.now())) / 1000;
    const sp = speedX(secs);
    const pts = Math.round(levelPoints(p.lv) * comboX(run.combo) * sp);
    run.score += pts;
    run.last = { ok, p, pts, got: value, secs, sp };
    const lvWas = run.lv;
    if (run.up >= stepFor(run.lv) && run.lv < topLevel(run)) { run.lv += 1; run.up = 0; }
    // one sound per answer: level up wins, then the combo tune while a multiplier is on
    mmSound(run.lv > lvWas ? 'levelup' : comboX(run.combo) > 1 ? 'combo' : 'correct');
    notePoints(ctx, pts);
    keepPlay(ctx);
    hold(ctx, run, MM.RIGHT_MS);
    return;
  }
  run.combo = 0; run.wrong += 1; run.up = 0;
  mmSound(skip ? 'skip' : 'wrong');
  // a miss never takes away a level reached (owner 2026-12-30); it resets the combo and the count
  run.last = { ok: false, skip, p, got: value };
  keepPlay(ctx);
  // a miss stays on screen with the fix until the player presses Next (owner 2026-12-30: it went
  // by too fast); in the 1-minute challenge the clock keeps running meanwhile
  run.lock = true;
  renderMm(ctx, 'next');
}

export function nextChallenge(ctx) {
  const run = ctx.run;
  if (!run || run.kind !== 'challenge' || !run.lock || Date.now() >= run.deadline) return;
  run.lock = false;
  run.last = null;
  run.cur = freshProblem(run.lv, run.used, run.endless, run.bonus);
  renderMm(ctx, 'input');
}

// The answered problem stays on screen with what was typed and how it scored (owner 2026-12-30:
// "you see what you typed and how it scored"), then the next problem comes. The gold key is Next
// meanwhile, so the player can go on at once; then the timer finds another problem and does nothing.
function hold(ctx, run, ms) {
  const held = run.cur;
  run.lock = true;
  renderMm(ctx, 'next');
  setTimeout(() => {
    if (ctx.run !== run || run.cur !== held || !run.lock || Date.now() >= run.deadline) return;
    run.lock = false;
    run.last = null;
    run.cur = freshProblem(run.lv, run.used, run.endless, run.bonus);
    renderMm(ctx, 'input');
  }, ms);
}
