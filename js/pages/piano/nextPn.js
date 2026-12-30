// Next note, or the round's end after the last one.
import { PN } from '../../data/piano.js';
import { pickNote } from './pickNote.js';
import { renderPn } from './renderPn.js';
import { endRound } from './endRound.js';

export function nextPn(ctx) {
  const run = ctx.run;
  if (ctx.view !== 'run' || !run.last) return;
  if (run.i + 1 >= PN.ROUND) { endRound(ctx); return; }
  run.i += 1;
  run.cur = pickNote(run.step, run.cur.p);
  run.last = null;
  run.passNow = false;
  renderPn(ctx);
}
