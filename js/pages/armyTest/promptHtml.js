// The question itself, by part: the word problem, the row of numbers, the two words, the mixed-up
// words in tiles, or "a is to b as c is to". Shared by the game and the static samples.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function promptHtml(partId, item) {
  if (partId === 'arith') return `<p class="mm-q at-q">${esc(item.q)}</p>`;
  if (partId === 'series') return `<p class="mm-q at-q at-row"><span class="mm-sr">${esc(t('at.seriesSr'))}</span>${item.row.map(n => `<span>${n}</span>`).join('')}<span class="at-gap" aria-hidden="true">?</span></p>`;
  if (partId === 'opp') return `<p class="mm-q at-q at-pair" lang="en"><span>${esc(item.w[0])}</span><span class="at-dot" aria-hidden="true">·</span><span>${esc(item.w[1])}</span></p>`;
  if (partId === 'sent') return `<p class="mm-q at-q at-tiles" lang="en">${(item.mix || item.s.split(' ')).map(w => `<span>${esc(w)}</span>`).join(' ')}</p>`;
  return `<p class="mm-q at-q" lang="en">${esc(t('at.analAsk', { a: item.a, b: item.b, c: item.c }))}</p>`;
}
