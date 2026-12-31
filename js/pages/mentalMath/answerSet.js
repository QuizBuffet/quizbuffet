// One answer in a lesson set or the Daily 10: marks it, shows the verdict and the worked line,
// and waits for Next. The Daily 10 saves each answer at once (one try a day, a reload cannot
// reroll it).
import { mmSound } from './mmSound.js';
import { renderMm } from './renderMm.js';
import { saveMm } from './saveMm.js';

export function answerSet(ctx, value) {
  const run = ctx.run;
  if (run.last) return;
  const ok = value === run.cur.a;
  run.res.push(ok ? 1 : 0);
  mmSound(ok ? 'correct' : 'wrong');
  run.last = { ok, p: run.cur };
  if (run.kind === 'daily') { ctx.store.dd.res = run.res.slice(); saveMm(ctx.store); }
  // a lesson set keeps its answers too, so a later visit goes on in the same set
  if (run.kind === 'lesson') { ctx.store.lessons[run.lesson].cur = run.res.slice(); saveMm(ctx.store); }
  renderMm(ctx, 'next');
}
