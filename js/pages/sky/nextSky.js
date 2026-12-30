// Next question, or the end of the round after the last one.
import { renderSky } from './renderSky.js';
import { endSky } from './endSky.js';

export function nextSky(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || !run.after) return;
  if (run.i + 1 >= run.qs.length) { endSky(ctx); return; }
  run.i += 1;
  run.after = null;
  renderSky(ctx);
}
