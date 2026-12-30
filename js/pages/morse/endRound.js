// The end of a round: the score, the best per mode kept on this device, a passed Learn group
// (a Read it round with MORSE.PASS or more right) moves the level on, the end event, the result.
import { MORSE } from '../../data/morse.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { rightOf } from './rightOf.js';
import { modeName } from './modeName.js';
import { saveMc } from './saveMc.js';
import { renderMc } from './renderMc.js';

export function endRound(ctx) {
  const run = ctx.run, store = ctx.store;
  const right = run.qs.filter((q, i) => rightOf(q, run.got[i])).length, total = run.qs.length;
  const prev = store.best[run.mode];
  const newBest = prev === undefined || right > prev;
  store.best[run.mode] = Math.max(prev || 0, right);
  store.plays = (store.plays || 0) + 1;
  let levelUp = false, passMiss = false;
  if (run.mode === 'read') {
    store.g[run.g] = Math.max(store.g[run.g] || 0, right);
    if (right >= MORSE.PASS && (store.lv || 0) <= run.g) { store.lv = run.g + 1; levelUp = true; }
    else if (right < MORSE.PASS && (store.lv || 0) <= run.g) passMiss = true;
  }
  saveMc(store);
  trackEvent('morse_end', { mode: run.src, right, total });
  ctx.result = { qs: run.qs, got: run.got, right, total, best: store.best[run.mode], newBest, levelUp, passMiss, pass: MORSE.PASS, g: run.g, name: modeName(run), again: [run.mode, run.g, run.type, run.src] };
  ctx.view = 'result';
  renderMc(ctx);
}
