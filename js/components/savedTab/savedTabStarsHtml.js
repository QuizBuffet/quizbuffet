// The Saved tab's "My starred" section: "Practice all starred" (one session over every test's
// stars), one row per test with its count, Practice and Flashcards (starredListHtml), then "See
// all on Progress" (/progress/#starred). With no saved course above it, the drawer's own title
// already says My starred, so the section heading is left out. '' when nothing is starred.
import { starredListHtml } from '../starred/starredListHtml.js';
import { allStarredUrl } from '../starred/allStarredUrl.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function savedTabStarsHtml(stars, withHeading) {
  if (!stars.length) return '';
  const total = stars.reduce((n, s) => n + s.keys.length, 0);
  return `<div class="svt-starred">
      ${withHeading ? `<p class="svt-title svt-sub">${t('star.allTitle')}</p>` : ''}
      <a class="svt-link svt-star-all" href="${allStarredUrl(stars)}" data-star-link="all"><span class="svt-name">${t('star.allPractice', { count: total, n: fmtNum(total) })}</span></a>
      ${starredListHtml(stars, 'svt')}
      <a class="svt-all" href="/progress/#starred" data-star-link="progress">${t('star.seeAll')}</a>
    </div>`;
}
