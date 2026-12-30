// A line as it is shown: the words exactly as in the transcript, with "..." where it starts or
// stops inside a sentence. With `gap` the missing words are a blank (Finish the line); with
// `fill` they are filled in and marked.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function quoteHtml(l, { gap = false, fill = false } = {}) {
  const lead = /^[a-z]/.test(l.a || l.b) ? '...' : '';
  const tail = /[.!?"]$/.test((l.c || l.b).trim()) ? '' : '...';
  const mid = gap ? `<span class="fw-gap"><span class="mm-sr">${esc(t('fw.gap'))}</span></span>` : fill ? `<mark class="fw-fill">${esc(l.b)}</mark>` : esc(l.b);
  return `<q class="fw-quote" lang="en">${lead}${esc(l.a)}${mid}${esc(l.c)}${tail}</q>`;
}
