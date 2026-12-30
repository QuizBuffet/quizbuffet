// Play / Pause in a lesson: shows the steps one after another (from the first when on the last),
// stopping on the last. Only offered when the browser welcomes motion.
import { KN } from '../../data/knots.js';
import { KN_PLAY_MS } from './playMs.js';
import { stopPlay } from './stopPlay.js';
import { renderKn } from './renderKn.js';

export function playSteps(ctx) {
  if (ctx.timer) { stopPlay(ctx); renderKn(ctx); return; }
  const k = KN.KNOTS.find(x => x.id === ctx.lesson.id);
  if (ctx.lesson.step === k.steps - 1) ctx.lesson.step = 0;
  ctx.timer = setInterval(() => {
    if (ctx.view !== 'lesson') { stopPlay(ctx); return; }
    ctx.lesson.step++;
    if (ctx.lesson.step >= k.steps - 1) { ctx.lesson.step = k.steps - 1; stopPlay(ctx); }
    renderKn(ctx, false);
  }, KN_PLAY_MS);
  renderKn(ctx);
}
