// Previous / Next in a lesson (stops the player).
import { KN } from '../../data/knots.js';
import { stopPlay } from './stopPlay.js';
import { renderKn } from './renderKn.js';

export function stepKn(ctx, by) {
  stopPlay(ctx);
  const k = KN.KNOTS.find(x => x.id === ctx.lesson.id);
  ctx.lesson.step = Math.max(0, Math.min(k.steps - 1, ctx.lesson.step + by));
  renderKn(ctx);
}
