// Segmented question progress (one segment per question, done, current and to come) and its
// caption, "Question 3 of 10. The last one is worth double." Not in the finale, which has no
// fixed length.
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyProgressHtml(view) {
  if (!view.total || view.meta?.stand || view.stand || !['count', 'q', 'reveal', 'board'].includes(view.phase)) return '';
  const cur = Math.min(view.num, view.total);
  const done = view.phase === 'reveal' ? cur : cur - 1;
  const segs = Array.from({ length: view.total }, (_, i) => `<i class="${i < done ? 'is-done' : i === cur - 1 ? 'is-now' : ''}"></i>`).join('');
  return `<div class="pt-prog"><div class="pt-segs" aria-hidden="true">${segs}</div><p class="pt-prog-t">${t('party.progress', { n: fmtNum(cur), total: fmtNum(view.total) })}</p></div>`;
}
