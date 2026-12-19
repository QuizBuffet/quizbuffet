// Line above a daily question (the name is in the full-screen bar): question n of total, the squares so far, and a note
// (right or missed, or that this is an uncounted practice run).
import { dailyGrid } from './dailyGrid.js';
import { t } from '../../i18n/t.js';

export function dailyStatusHtml(ctx, n, note = '') {
  const run = ctx.practice || ctx.run;
  const tag = ctx.practice ? ` <span class="dl-tag">${t('daily.practiceTag')}</span>` : '';
  return `<span class="dl-status">${t('daily.progress', { n, total: ctx.qs.length })}${tag}</span>
    <span class="dl-grid-mini" aria-hidden="true">${dailyGrid(run.res)}</span>${note ? `<span class="dl-note">${note}</span>` : ''}`;
}
