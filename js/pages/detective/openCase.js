// Opens a case full screen: sends detective_start the first time a case is opened unanswered.
import { trackEvent } from '../../analytics/trackEvent.js';
import { renderDt } from './renderDt.js';

export function openCase(ctx, id) {
  ctx.view = 'case';
  ctx.id = id;
  ctx.confirm = false;
  if (!ctx.store.c[id]) trackEvent('detective_start', { case: id });
  renderDt(ctx);
}
