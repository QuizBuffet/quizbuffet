// "I'm done, show my score", or the last situation answered: the score of this sitting, and how far
// the lap is. The lap itself was saved with every answer.
import { rightIn } from './rightIn.js';
import { saveMn } from './saveMn.js';
import { sendEnd } from './sendEnd.js';
import { renderMn } from './renderMn.js';
import { scoreSounds } from './scoreSounds.js';

export function endMn(ctx) {
  const run = ctx.run;
  const items = run.items.slice(run.from, run.got.length);
  const got = run.got.slice(run.from);
  if (!items.length) return;
  ctx.store.plays += 1;
  saveMn(ctx.store);
  sendEnd(run);
  ctx.result = { items, got, score: rightIn(items, got), total: items.length, from: run.from, seen: run.got.length, all: run.items.length };
  ctx.run = null;
  ctx.view = 'done';
  renderMn(ctx);
  scoreSounds(ctx);
}
