// The seconds counter beside a challenge question: ticks every 100 ms from the moment the problem
// was shown (run.cur.t0) until it is answered. Decoration for sighted players (aria-hidden); the
// answer line says the time in words.
import { fmtSecs } from './fmtSecs.js';

export function tickSecs(ctx) {
  clearInterval(ctx.stick);
  const run = ctx.run;
  if (ctx.view !== 'run' || run?.kind !== 'challenge' || run.last) return;
  const el = ctx.root.querySelector('#mg-secs');
  if (!el) return;
  ctx.stick = setInterval(() => {
    if (!el.isConnected || ctx.run !== run || run.last) { clearInterval(ctx.stick); return; }
    el.textContent = fmtSecs((Date.now() - run.cur.t0) / 1000);
  }, 100);
}
