// Progress as small numbered squares, one per lesson: outline, brass outline for the next one,
// filled with a tick once solved. One image to a screen reader (the count is the line under it).
import { t } from '../../i18n/t.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';

const TICK = '<svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true"><path d="M5 12.5l4.5 4.5L19 7.5" fill="none" stroke="currentColor" stroke-width="4" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function squaresHtml(store, next) {
  const n = CHESS.LESSONS.filter(l => store.solved[l.id]).length;
  const cells = CHESS.LESSONS.map((l, i) => {
    const got = store.solved[l.id];
    return `<span class="ch-sqr${got ? ' ch-sqr-got' : i === next ? ' ch-sqr-next' : ''}">${got ? TICK : ''}${i + 1}</span>`;
  }).join('');
  return `<div class="ch-squares" role="img" aria-label="${esc(t('ch.progress', { n, total: CHESS.LESSONS.length }))}">${cells}</div>`;
}
