// The line in the top bar during a class quiz: question n of total, and a right or missed note
// after an answer (never shown when the link keeps answers for the end).
import { t } from '../../i18n/t.js';

export function classStatus(ctx, n, note = '') {
  document.getElementById('quiz-meta').innerHTML = `<span class="cls-status">${t('teach.progress', { n, total: ctx.qs.length })}</span>${note ? ` <span class="cls-status-note">${note}</span>` : ''}`;
}
