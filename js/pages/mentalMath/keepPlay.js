// Saves an endless Start round's score, combo, level and counts in qb_mm.play after every answer,
// so leaving (the X, closing the tab) and coming back later continues it. I'm done clears it.
import { saveMm } from './saveMm.js';

export function keepPlay(ctx) {
  const r = ctx.run;
  if (!r || !r.endless || r.bonus) return;
  ctx.store.play = { score: r.score, combo: r.combo, bestCombo: r.bestCombo, lv: r.lv, peak: Math.max(r.peak || 0, r.lv), up: r.up, right: r.right, wrong: r.wrong, c: 1 }; // c: its points are already in the lifetime total
  saveMm(ctx.store);
}
