// A new round: score 0, level 1. The 1-minute challenge starts its clock; Start (endless, owner
// 2026-12-30: "you play until you're done") has no clock and ends with I'm done.
import { mmSound } from './mmSound.js';
import { totalPts } from './totalPts.js';
import { MM } from '../../data/mentalMath.js';
import { genProblem } from './genProblem.js';
import { genLevel } from './genLevel.js';
import { evalExpr } from './evalExpr.js';
import { renderMm } from './renderMm.js';
import { trackEvent } from '../../analytics/trackEvent.js';

// an endless Start round climbs the LADDER and on (genLevel)
export function freshProblem(lv, used, endless, bonus) {
  const gen = endless ? genLevel : genProblem;
  for (let i = 0; i < 30; i++) {
    const p = gen(lv, Math.random, bonus);
    // the same numbers with another fruit or unit are the same problem
    if (used.has(p.x)) continue;
    used.add(p.x);
    return { ...p, a: evalExpr(p.x), t0: Date.now() };
  }
  const p = gen(lv, Math.random, bonus);
  return { ...p, a: evalExpr(p.x), t0: Date.now() };
}

// bonus: a bonus round (negatives, roots, circles) on its own levels; the saved Start round, its level and
// the highest level are never touched (keepPlay, notePoints, endChallenge)
export function startChallenge(ctx, endless = false, lv = 0, bonus = '') {
  const used = new Set();
  // an endless round left without I'm done goes on where it stopped, also on a later visit
  // (owner 2026-12-30: "it should keep going for returning users"); kept in qb_mm.play
  // a level picked on the home view starts over at that level
  let kept = endless && !lv && !bonus && ctx.store.play ? ctx.store.play : null;
  // a round saved after the old level drop on a miss goes back to the highest level it reached
  // (its peak; rounds saved before peak existed use the highest level ever, store.hl)
  if (kept) { const top = kept.peak || ctx.store.hl || kept.lv; if (top > kept.lv) kept = { ...kept, lv: top, up: 0 }; }
  const base = kept || { score: 0, combo: 0, bestCombo: 0, lv: lv || (endless && !bonus && ctx.store.lastLv) || 1, up: 0, right: 0, wrong: 0 };
  // a round saved before lifetime points existed adds its score once when continued
  if (kept && !kept.c) ctx.store.pts = totalPts(ctx.store) + (kept.score || 0);
  if (!bonus) ctx.store.hl = Math.max(ctx.store.hl || 0, base.lv);
  ctx.run = { pts0: totalPts(ctx.store), kind: 'challenge', endless, bonus, deadline: endless ? Infinity : Date.now() + MM.SECONDS * 1000, ...base, used, cur: freshProblem(base.lv, used, endless, bonus), last: null, lock: false };
  ctx.view = 'run';
  trackEvent('mental_math_start', { kind: bonus ? 'bonus' : endless ? 'play' : 'challenge' });
  renderMm(ctx, 'top');
  mmSound('start');
  clearInterval(ctx.tick);
  if (endless) return;
  ctx.tick = setInterval(() => {
    const left = Math.max(0, Math.ceil((ctx.run.deadline - Date.now()) / 1000));
    const el = document.getElementById('mm-clock');
    if (el) el.textContent = left;
    // each of the last 5 seconds ticks once
    if (left > 0 && left <= 5 && left !== ctx.run.tickAt) { ctx.run.tickAt = left; mmSound('tick'); }
    if (left <= 0) { clearInterval(ctx.tick); ctx.onTimeUp(); }
  }, 250);
}
