// Find it: a tap on the drawing at x, y (shares of the plate). It counts when the nearest marked
// part is the asked one and the tap is within ANATOMY.TOL of it.
import { ANATOMY } from '../../data/anatomy.js';
import { plateOf } from './plateOf.js';
import { nearestSpot } from './nearestSpot.js';
import { renderAn } from './renderAn.js';

export function answerFind(ctx, x, y) {
  const run = ctx.run;
  if (!run || run.last || run.mode !== 'find') return;
  const ask = run.order[run.qi];
  const near = nearestSpot(plateOf(run.plate), x, y);
  const ok = near.id === ask && near.dist <= ANATOMY.TOL;
  run.last = { x, y, near: near.dist <= ANATOMY.TOL ? near.id : null, ok };
  if (ok) run.right++;
  run.log.push([ask, ok ? 1 : 0]);
  renderAn(ctx, 'next');
}
