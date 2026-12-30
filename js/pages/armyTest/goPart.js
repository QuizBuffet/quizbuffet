// Starts the current part's clock and shows its first question; at zero the part ends with the
// questions left unanswered.
import { AT } from '../../data/armyTest.js';
import { renderAt } from './renderAt.js';
import { endPart } from './endPart.js';

export function goPart(ctx) {
  const run = ctx.run;
  run.qi = 0;
  run.deadline = Date.now() + AT.PARTS[run.pi].sec * 1000;
  ctx.view = 'run';
  renderAt(ctx);
  clearInterval(ctx.tick);
  ctx.tick = setInterval(() => {
    const left = Math.max(0, Math.ceil((run.deadline - Date.now()) / 1000));
    const el = document.getElementById('at-clock');
    if (el) el.textContent = left;
    if (left <= 0) endPart(ctx);
  }, 250);
}
