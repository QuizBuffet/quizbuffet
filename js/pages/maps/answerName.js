// A pick in Name it: the tap on a choice is the answer; the panel then shows it marked.
import { renderMp } from './renderMp.js';

export function answerName(ctx, id) {
  const run = ctx.run;
  if (!run || run.mode !== 'name' || run.got[run.i] != null) return;
  run.got[run.i] = id;
  if (id === run.qs[run.i].id) run.right += 1;
  renderMp(ctx);
}
