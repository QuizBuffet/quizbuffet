// The player's answer to the case on screen (a tap is the answer, one per case): stored at once
// with whether the hint was opened, detective_end sent, then the verdict and solution are shown.
import { trackEvent } from '../../analytics/trackEvent.js';
import { saveDt } from './saveDt.js';
import { renderDt } from './renderDt.js';

export function answerCase(ctx, pick) {
  const c = ctx.view === 'case' && ctx.cases.find(x => x.id === ctx.id);
  if (!c || ctx.store.c[c.id]) return;
  const hint = ctx.store.h[c.id] ? 1 : 0;
  ctx.store.c[c.id] = [pick, hint];
  delete ctx.store.h[c.id];
  if (!ctx.cases.some(x => !ctx.store.c[x.id])) ctx.store.plays = (ctx.store.plays || 0) + 1;
  saveDt(ctx.store);
  trackEvent('detective_end', { case: c.id, right: pick === c.answer, hints: hint });
  renderDt(ctx, 'after');
}
