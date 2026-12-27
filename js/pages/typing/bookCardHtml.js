// One book card of the library: a coloured cover (title, author, year, the language when it is
// not English), then pages, typing time at the default speed, where its challenge stands
// (with a bar once started) and the button that opens it.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { typEsc } from './typEsc.js';
import { pageMinutes } from './pageMinutes.js';
import { fmtDur } from './fmtDur.js';
import { cardStatusText } from './cardStatusText.js';
import { TYP_CHECK } from './typIcons.js';

const GO = { new: 'typ.start', active: 'typ.continueShort', late: 'typ.continueShort', done: 'typ.openBook' };

export function bookCardHtml({ book, i, s }, today) {
  const go = t(GO[s.state]);
  return `<li class="typ-bk typ-hue${i % 4} typ-is-${s.state}">
      <div class="typ-bk-cover">
        <span class="typ-bk-title"${book.lang ? ` lang="${book.lang}"` : ''}>${typEsc(book.title)}</span>
        <span class="typ-bk-by">${typEsc(book.author)}, ${book.year}${book.lang ? ` · ${t(`typ.lang.${book.lang}`)}` : ''}</span>
      </div>
      <div class="typ-bk-body">
        <p class="typ-bk-row"><strong>${t('typ.pagesN', { count: book.pages, n: fmtNum(book.pages) })}</strong><span>${t('typ.about', { time: fmtDur(pageMinutes(book, book.pages, TYPING.WPM_DEFAULT)) })}</span></p>
        ${s.state === 'new' ? '' : `<span class="typ-bar" aria-hidden="true"><span style="width:${s.pct.toFixed(1)}%"></span></span>`}
        <p class="typ-bk-row"><span class="typ-bk-state">${s.state === 'done' ? TYP_CHECK : ''}${typEsc(s.state === 'active' || s.state === 'late' ? `${t('typ.cardActive', { page: fmtNum(s.page), pages: fmtNum(book.pages) })} · ${cardStatusText(s, today)}` : cardStatusText(s, today))}</span>
        <button type="button" class="typ-bk-go" data-book="${book.slug}" aria-label="${typEsc(t('typ.goAria', { action: go, title: book.title }))}">${go}</button></p>
      </div>
    </li>`;
}
