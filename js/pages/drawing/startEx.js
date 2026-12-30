// Opens one of Ruskin's exercises: a scored one with fresh paper (and sends drawing_start), or a
// go-draw prompt (VI, VIII), which has no score and sends nothing.
import { DR } from '../../data/drawing.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { renderDr } from './renderDr.js';

export function startEx(ctx, id, v = 0) {
  const ex = DR.EXERCISES.find(e => e.id === id);
  if (!ex) return;
  ctx.cur = { kind: 'ex', ex: id, v };
  ctx.ink = []; ctx.result = null; ctx.empty = false;
  ctx.view = ex.kind === 'prompt' ? 'prompt' : 'ex';
  if (ex.kind !== 'prompt') trackEvent('drawing_start', { track: 'drawing', item: id });
  renderDr(ctx);
}
