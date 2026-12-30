// A new 1-minute challenge: score 0, level 1, the clock started on the first problem.
import { MM } from '../../data/mentalMath.js';
import { genProblem } from './genProblem.js';
import { evalExpr } from './evalExpr.js';
import { renderMm } from './renderMm.js';
import { trackEvent } from '../../analytics/trackEvent.js';

export function freshProblem(lv, used) {
  for (let i = 0; i < 30; i++) {
    const p = genProblem(lv, Math.random);
    if (used.has(p.q)) continue;
    used.add(p.q);
    return { ...p, a: evalExpr(p.x) };
  }
  const p = genProblem(lv, Math.random);
  return { ...p, a: evalExpr(p.x) };
}

export function startChallenge(ctx) {
  const used = new Set();
  ctx.run = { kind: 'challenge', deadline: Date.now() + MM.SECONDS * 1000, score: 0, combo: 0, bestCombo: 0, lv: 1, up: 0, right: 0, wrong: 0, used, cur: freshProblem(1, used), last: null, lock: false };
  ctx.view = 'run';
  trackEvent('mental_math_start', { kind: 'challenge' });
  renderMm(ctx, 'top');
  clearInterval(ctx.tick);
  ctx.tick = setInterval(() => {
    const left = Math.max(0, Math.ceil((ctx.run.deadline - Date.now()) / 1000));
    const el = document.getElementById('mm-clock');
    if (el) el.textContent = left;
    if (left <= 0) { clearInterval(ctx.tick); ctx.onTimeUp(); }
  }, 250);
}
