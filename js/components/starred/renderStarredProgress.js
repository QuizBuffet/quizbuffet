// "My starred" on /progress/ (#starred, before #progress-footer, so before Saved courses): every
// test with starred questions on this device (starredListHtml) and "Practice all starred", one
// session over every test's stars (allStarredUrl). Drawn only when something is starred,
// removed otherwise; scrolls into view once when the URL carries #starred.
import { getAllStarred } from '../../storage/getAllStarred.js';
import { allStarredUrl } from './allStarredUrl.js';
import { starredListHtml } from './starredListHtml.js';
import { onStarLinkClick } from './onStarLinkClick.js';
import { injectStarCss } from './injectStarCss.js';
import { starIcon } from './starIcon.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function renderStarredProgress() {
  const footer = document.getElementById('progress-footer');
  const list = getAllStarred();
  let el = document.getElementById('starred');
  if (!footer || !list.length) { el?.remove(); return; }
  injectStarCss();
  if (!el) {
    el = document.createElement('section');
    el.id = 'starred';
    footer.before(el);
    el.addEventListener('click', onStarLinkClick);
  }
  const total = list.reduce((n, s) => n + s.keys.length, 0);
  el.innerHTML = `<h2>${t('star.allTitle')}</h2>
    <p class="qb-sp-note">${t('star.allNote')}</p>
    <a class="qb-sp-all" href="${allStarredUrl(list)}" data-star-link="all">${starIcon(true)}${t('star.allPractice', { count: total, n: fmtNum(total) })}</a>
    ${starredListHtml(list, 'qb-sp')}`;
  if (location.hash === '#starred' && !el._qbScrolled) {
    el._qbScrolled = true;
    el.scrollIntoView();
  }
}
