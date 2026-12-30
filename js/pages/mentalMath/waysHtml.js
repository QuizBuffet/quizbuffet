// "Three more ways to play" on the home view: the 1-minute challenge (a gold ring with the
// seconds), the Daily 10 (dailyCardHtml) and Learn it (one dot per lesson of the book, filled once
// the lesson is finished). Each card has its own button.
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';
import { dailyCardHtml } from './dailyCardHtml.js';
import { learnLine } from './learnLine.js';
import { MM } from '../../data/mentalMath.js';
import { MM_COUNTS } from '../../data/mentalMathCounts.js';

export function waysHtml(s, off) {
  const ls = s.lessons || {};
  const dots = MM_COUNTS.lessons.map(l => `<span${ls[l]?.done ? ' class="mh-dot-on"' : ''}></span>`).join('');
  return `<section class="mh-ways" aria-labelledby="mh-ways-h">
        <h2 id="mh-ways-h">${esc(t('mm.h.ways'))}</h2>
        <div class="mh-cards">
          <div class="mh-card">
            <span class="mh-ring" aria-hidden="true">${MM.SECONDS}</span>
            <h3>${esc(t('mm.go'))}</h3>
            <p class="mh-cardsub">${esc(t('mm.goSub', { n: MM.SECONDS }))}</p>
            <button type="button" class="mh-btn mh-gold" data-act="go"${off}>${esc(t('mm.h.goBtn'))}</button>
          </div>
          ${dailyCardHtml(s)}
          <div class="mh-card">
            <p class="mh-dots" aria-hidden="true">${dots}</p>
            <h3>${esc(t('mm.learn'))}</h3>
            <p class="mh-cardsub">${esc(learnLine(ls))}</p>
            <button type="button" class="mh-btn mh-line" data-act="learn"${off}>${esc(t('mm.h.learnBtn'))}</button>
          </div>
        </div>
      </section>`;
}
