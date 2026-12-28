// Inner markup of the Typing tab: the label button, then the drawer with the day streak (only
// when there is one) and three links into /skills/typing/ (data-link names each for the click event).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const ARROW = '<svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M13 5l-1.4 1.4 4.6 4.6H4v2h12.2l-4.6 4.6L13 19l7-7z"/></svg>';
const LINKS = [['start', '/skills/typing/', 'typTab.start'], ['books', '/skills/typing/#books', 'typTab.books'], ['lessons', '/skills/typing/#lessons', 'typTab.lessons']];

export function typingTabHtml(open, streak) {
  const days = streak > 0 ? `<p class="typt-streak">${t('typTab.streak', { count: streak, n: fmtNum(streak) })}</p>` : '';
  return `
  <div class="typt-slide">
    <button type="button" class="typt-label" aria-expanded="${open}" aria-controls="typt-panel">
      <svg class="typt-chev" width="14" height="14" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M15.4 5.4L14 4l-8 8 8 8 1.4-1.4L8.8 12z"/></svg>
      <span>${t('typTab.tab')}</span>
    </button>
    <div class="typt-panel" id="typt-panel" role="region" aria-label="${t('typTab.title')}"${open ? '' : ' inert'}>
      <div class="typt-head">
        <p class="typt-title">${t('typTab.title')}</p>
        <button type="button" class="typt-close" aria-label="${t('typTab.close')}" title="${t('typTab.close')}">
          <svg width="16" height="16" viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6.4 5L5 6.4 10.6 12 5 17.6 6.4 19l5.6-5.6 5.6 5.6 1.4-1.4-5.6-5.6L19 6.4 17.6 5 12 10.6z"/></svg>
        </button>
      </div>
      <p class="typt-note">${t('typTab.note')}</p>${days}${LINKS.map(([id, href, key]) => `
      <a class="typt-link" href="${href}" data-link="${id}"><span>${t(key)}</span>${ARROW}</a>`).join('')}
    </div>
  </div>`;
}
