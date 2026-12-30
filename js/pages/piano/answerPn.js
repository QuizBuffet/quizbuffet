// The player tapped a key (pitch class 0 to 11): it counts at once (a tap is the answer), the note
// sounds at its real pitch, and the screen shows the pick, the verdict and the right key.
import { PN } from '../../data/piano.js';
import { pitch } from './pitch.js';
import { playNote } from './playNote.js';
import { renderPn } from './renderPn.js';

export function answerPn(ctx, pc) {
  const run = ctx.run;
  if (ctx.view !== 'run' || run.last) return;
  const p = pitch(run.cur.p);
  const ok = pc === p.pc;
  run.last = { pick: pc, ok };
  run.right += ok ? 1 : 0;
  run.row = ok ? run.row + 1 : 0;
  run.bestRow = Math.max(run.bestRow, run.row);
  run.passNow = !run.passed && (run.row >= PN.PASS_RUN || run.right >= PN.PASS_RIGHT);
  run.passed = run.passed || run.passNow;
  playNote(p.midi);
  renderPn(ctx);
}
