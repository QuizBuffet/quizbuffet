// Opens a cursive item (lesson li, item ii) with fresh paper and sends drawing_start.
import { DR } from '../../data/drawing.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { renderDr } from './renderDr.js';

export function startTrace(ctx, li, ii) {
  const id = DR.LESSONS[li].items[ii];
  ctx.cur = { kind: 'trace', li, ii, id };
  ctx.ink = []; ctx.result = null; ctx.empty = false;
  ctx.view = 'trace';
  trackEvent('drawing_start', { track: 'cursive', item: id });
  renderDr(ctx);
}
