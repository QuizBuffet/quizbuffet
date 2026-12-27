// Home card 3: the book being read (day of the deadline, progress, on pace or not) with
// Continue typing, or a way to the books when none is started.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { typEsc } from './typEsc.js';

export function keepCardHtml(cur, today) {
  if (!cur) {
    return `<section class="typ-hc typ-hc-keep" aria-labelledby="typ-hc-keep">
      <h3 class="typ-hc-k" id="typ-hc-keep">${t('typ.keepTitle')}</h3>
      <p class="typ-hc-title">${t('typ.keepNone')}</p>
      <p class="typ-hc-note">${t('typ.keepNoneText')}</p>
      <a class="typ-hc-btn" href="#books">${t('typ.pickBook')}</a>
    </section>`;
  }
  const { book, st, s } = cur;
  const pace = s.state === 'late' ? t('typ.cardLate') : s.goal <= Math.ceil(book.pages / st.d) ? t('typ.onPace') : t('typ.behind');
  const day = Math.min(st.d, today - st.s + 1);
  return `<section class="typ-hc typ-hc-keep" aria-labelledby="typ-hc-keep">
      <h3 class="typ-hc-k" id="typ-hc-keep">${t('typ.keepTitle')}</h3>
      <p class="typ-hc-title"${book.lang ? ` lang="${book.lang}"` : ''}>${typEsc(book.title)}</p>
      <p class="typ-hc-sub">${typEsc(book.author)} · ${t('typ.dayOf', { day: fmtNum(day), days: fmtNum(st.d) })}</p>
      <span class="typ-hc-bar" aria-hidden="true"><span style="width:${s.pct.toFixed(1)}%"></span></span>
      <p class="typ-hc-row"><span>${t('typ.cardActive', { page: fmtNum(s.page), pages: fmtNum(book.pages) })}</span><span>${pace}</span></p>
      <button type="button" class="typ-hc-btn" data-cont="${book.slug}">${t('typ.continue')}</button>
    </section>`;
}
