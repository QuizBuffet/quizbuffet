// Closes a part (its event with the part's score) and opens the next part's directions, or the
// result after part 5.
import { AT } from '../../data/armyTest.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { rightOf } from './rightOf.js';
import { renderAt } from './renderAt.js';
import { finishAt } from './finishAt.js';

export function endPart(ctx) {
  clearInterval(ctx.tick);
  const run = ctx.run, p = run.parts[run.pi];
  trackEvent('army_test_part', { part: p.id, right: p.items.filter((x, i) => rightOf(x, p.got[i])).length, total: p.items.length });
  if (run.pi + 1 >= AT.PARTS.length) { finishAt(ctx); return; }
  run.pi += 1;
  ctx.view = 'part';
  renderAt(ctx);
}
