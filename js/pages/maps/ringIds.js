// The shapes that may get a tap circle: those the round asks about, or in Name it only the
// highlighted country (its ring only shows where it is).
import { askedIds } from './askedIds.js';

export function ringIds(ctx) {
  const run = ctx.run;
  return new Set(run.mode === 'name' ? [run.qs[run.i].id] : askedIds(run.mode, ctx.data));
}
