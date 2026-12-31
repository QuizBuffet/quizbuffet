// What the 1922 book said (its chapter and a short exact quote) and, when manners changed, the
// line about today; a rule that no longer holds is labelled an old rule first; a situation the book does not cover says it is our own question.
import { t } from '../../i18n/t.js';
import { MN } from '../../data/manners.js';
import { esc } from '../mentalMath/esc.js';

export function quoteHtml(item) {
  const book = item.ch
    ? `<figure class="mn-quote"><figcaption>${esc(t('mn.bookSaid', { ch: item.ch, title: MN.CHAPTERS[item.ch] }))}</figcaption><blockquote lang="en">${esc(item.q)}</blockquote></figure>`
    : `<p class="mn-own">${esc(t('mn.own'))}</p>`;
  const old = item.old ? `<p class="mn-old">${esc(t('mn.old'))}</p>` : '';
  const today = item.today ? `<p class="mn-today"><b>${esc(t('mn.today'))}</b> <span lang="en">${esc(item.today)}</span></p>` : '';
  return old + book + today;
}
