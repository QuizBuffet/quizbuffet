// The end of a round: counts the right answers, opens the next step when a Start round at the
// player's step reached SKY.PASS, keeps the best per mode, sends sky_end and shows the result.
import { SKY } from '../../data/sky.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveSky } from './saveSky.js';
import { renderSky } from './renderSky.js';
import { stepCount } from './stepCount.js';

export function endSky(ctx) {
  const run = ctx.run, store = ctx.store;
  const right = run.got.filter((g, i) => g === run.qs[i].ans).length;
  const total = run.qs.length;
  const steps = stepCount(ctx.figs.length);
  const review = run.mode === 'learn' && run.step > steps;
  const passed = run.mode === 'learn' && !review && right >= SKY.PASS;
  if (passed && (store.step || 1) === run.step) store.step = run.step + 1;
  store.plays = (store.plays || 0) + 1;
  store.best = { ...store.best, [run.mode]: Math.max(store.best?.[run.mode] || 0, right) };
  saveSky(store);
  trackEvent('sky_end', { mode: run.mode, right, total });
  ctx.result = { mode: run.mode, step: run.step, right, total, passed, review, last: passed && run.step === steps, figs: ctx.figs.length, pass: SKY.PASS, best: store.best[run.mode] };
  ctx.run = null;
  ctx.view = 'result';
  renderSky(ctx);
}
