// The deadline choices for the pages still to type: one per TYPING.PACES entry, each
// { id, days, perDay, minutes a day at `wpm` }. Choices that come to the same number of days
// are offered once (a short story has no 3-pages-a-day pace worth showing twice).
import { TYPING } from '../../data/typing.js';
import { pageMinutes } from './pageMinutes.js';

export function paceOptions(book, pagesLeft, wpm) {
  const out = [];
  for (const pace of TYPING.PACES) {
    const days = Math.max(1, Math.ceil(pagesLeft / pace.perDay));
    if (out.some(o => o.days === days)) continue;
    const perDay = Math.ceil(pagesLeft / days);
    out.push({ id: pace.id, days, perDay, minutes: pageMinutes(book, perDay, wpm) });
  }
  return out;
}
