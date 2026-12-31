// Start over: the first tap asks, the second forgets the lap and starts a new one.
import { t } from '../../i18n/t.js';
import { saveMn } from './saveMn.js';
import { startMn } from './startMn.js';

export function overMn(ctx, btn) {
  if (!btn.dataset.sure) {
    btn.dataset.sure = '1';
    btn.textContent = t('mn.overSure');
    return;
  }
  ctx.store.lap = null;
  saveMn(ctx.store);
  startMn(ctx);
}
