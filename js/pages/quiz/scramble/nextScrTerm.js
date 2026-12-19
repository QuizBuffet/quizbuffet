// After a solved or skipped term: the next one, or the done screen after the last
// (finishScr.js sends scramble_complete and keeps the best score).
import { startScrTerm } from './startScrTerm.js';
import { finishScr } from './finishScr.js';
import { saveScrRun } from './saveScrRun.js';

export function nextScrTerm(ctx) {
  const { s } = ctx;
  if (s.i + 1 >= s.keys.length) {
    s.status = 'done';
    finishScr(ctx);
  } else {
    s.i++;
    startScrTerm(ctx);
  }
  saveScrRun(s);
  ctx.show();
}
