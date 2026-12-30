// Name it: a tap on one of the four names is the answer.
import { renderAn } from './renderAn.js';

export function answerName(ctx, i) {
  const run = ctx.run;
  if (!run || run.last || run.mode !== 'name') return;
  const ask = run.order[run.qi];
  const pick = run.choices[run.qi][i];
  if (!pick) return;
  const ok = pick === ask;
  run.last = { pick, ok };
  if (ok) run.right++;
  run.log.push([ask, ok ? 1 : 0]);
  renderAn(ctx, 'next');
}
