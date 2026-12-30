// A new round: score 0, level 1. The 1-minute challenge starts its clock; Start (endless, owner
// 2026-12-30: "you play until you're done") has no clock and ends with I'm done.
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

export function startChallenge(ctx, endless = false) {
  const used = new Set();
  ctx.run = { kind: 'challenge', endless, deadline: endless ? Infinity : Date.now() + MM.SECONDS * 1000, score: 0, combo: 0, bestCombo: 0, lv: 1, up: 0, right: 0, wrong: 0, used, cur: freshProblem(1, used), last: null, lock: false };
  ctx.view = 'run';
  trackEvent('mental_math_start', { kind: endless ? 'play' : 'challenge' });
  renderMm(ctx, 'top');
  clearInterval(ctx.tick);
  if (endless) return;
  ctx.tick = setInterval(() => {
    const left = Math.max(0, Math.ceil((ctx.run.deadline - Date.now()) / 1000));
    const el = document.getElementById('mm-clock');
    if (el) el.textContent = left;
    if (left <= 0) { clearInterval(ctx.tick); ctx.onTimeUp(); }
  }, 250);
}
