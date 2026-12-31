// Adds a right answer's points to the lifetime total (the rank), keeps the highest level ever
// reached and, on a Start round, the best round score with its right count, then saves.
import { saveMm } from './saveMm.js';
import { totalPts } from './totalPts.js';

export function notePoints(ctx, pts) {
  const s = ctx.store, run = ctx.run;
  s.pts = totalPts(s) + pts;
  if (!run.bonus) s.hl = Math.max(s.hl || 0, run.lv);
  if (run.endless && !run.bonus && run.score > (s.pb || 0)) { s.pb = run.score; s.pbr = run.right; }
  saveMm(s);
}
