// The status line above a Sudden Death question: test name, streak, hearts, progress to the
// next heart, and a one-off note (heart earned, heart broken).
import { SD } from '../../../data/suddenDeath.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function sdStatusHtml(ctx, note = '') {
  const { run } = ctx;
  const next = run.hearts < SD.HEART_MAX
    ? `<span>${t('sd.nextHeart', { count: SD.HEART_EVERY - run.chain })}</span>` : '';
  return `<span class="sd-name">${t('sd.title', { name: ctx.name })}</span>
    <span class="sd-stats"><strong>${t('sd.streak', { count: fmtNum(run.streak) })}</strong>
    <span>${t('sd.hearts', { count: run.hearts, max: SD.HEART_MAX })}</span>${next}</span>
    ${note ? `<span class="sd-note">${note}</span>` : ''}`;
}
