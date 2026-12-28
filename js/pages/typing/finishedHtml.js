// The finished-book block: the stamp, how the finish compares with the deadline, typing time,
// speed and accuracy, a WhatsApp share (no personal data, just the book and the speed), and
// Type it again.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { typEsc } from './typEsc.js';
import { fmtDur } from './fmtDur.js';
import { bookAverages } from './bookAverages.js';
import { TYP_CHECK } from './typIcons.js';

const SHARE_URL = 'https://quizbuffet.com/skills/typing/?utm_source=typing&utm_medium=whatsapp&utm_campaign=book_finished';

export function finishedHtml(book, st) {
  const { wpm, acc } = bookAverages(st);
  const diff = st.s + st.d - 1 - st.f;
  const when = diff > 0 ? t('typ.finEarly', { count: diff }) : diff === 0 ? t('typ.finOnTime') : t('typ.finLate', { count: -diff });
  const share = t('typ.shareText', { pages: fmtNum(book.pages), title: book.title, author: book.author, wpm, url: SHARE_URL });
  return `<div class="typ-fin">
      <p class="typ-stamp">${TYP_CHECK}${t('typ.finTitle')}</p>
      <p class="typ-fin-line">${typEsc(t('typ.finLine', { pages: fmtNum(book.pages), title: book.title }))}</p>
      <p>${when}</p>
      <ul class="typ-facts">
        <li>${t('typ.finTime', { time: fmtDur(st.ms / 60000) })}</li>
        <li>${t('typ.statWpm', { wpm })}</li>
        <li>${t('typ.statAcc', { acc: fmtPct(acc) })}</li>
      </ul>
      <div class="typ-actions">
        <a class="typ-btn" data-share="${book.slug}" href="https://wa.me/?text=${encodeURIComponent(share)}" target="_blank" rel="noopener">${t('typ.shareWa')}</a>
        <button type="button" class="typ-btn2" data-act="again">${t('typ.again')}</button>
      </div>
    </div>`;
}
