// The badges as round medals (owner redesign 2026-12-30): locked ones a dashed outline, earned
// ones solid gold, a short mark inside. Each medal is a button that shows how to earn it
// (aria-expanded): on a phone the lines are hidden until a medal is tapped (bindMedals.js); on
// wider screens they always show and the medals say so (syncMedals.js). The section names the
// site and the game (owner 2026-12-30: a screenshot must say where a badge is from), and an earned
// badge's line carries a Download card button (bindMedals, downloadBadge.js).
import { t } from '../../i18n/t.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { badgeMark } from './badgeMark.js';

const DL = '<svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true" focusable="false"><path d="M12 4v11m0 0l-4-4m4 4l4-4M5 19h14" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function badgesHtml(bd) {
  const n = MM.BADGES.filter(id => bd[id]).length;
  const items = MM.BADGES.map(id => {
    const got = !!bd[id];
    return `<li class="${got ? 'mh-won' : ''}"><button type="button" class="mh-medal" aria-expanded="false" aria-controls="mh-bd-${id}"><span class="mh-coin" aria-hidden="true">${esc(badgeMark(id))}</span><span class="mh-bname">${esc(t(`mm.badge.${id}`))}</span><span class="mm-sr">${esc(t(got ? 'mm.badgeGot' : 'mm.h.locked'))}</span></button><span class="mh-bdesc" id="mh-bd-${id}">${esc(t(`mm.badge.${id}.how`))}${got ? ` <button type="button" class="mh-dl" data-badge="${id}" data-day="${Number(bd[id]) || 0}">${DL}${esc(t('mm.h.card'))}<span class="mm-sr"> ${esc(t(`mm.badge.${id}`))}</span></button>` : ''}</span></li>`;
  }).join('');
  return `<section class="mh-badges" aria-labelledby="mm-badges-h">
        <p class="mh-bbrand"><b translate="no">QuizBuffet</b> <span aria-hidden="true">&#183;</span> ${esc(t('mm.h1'))} <span class="mh-burl" translate="no">quizbuffet.com/mental-math</span></p>
        <div class="mh-bhead">
          <h2 id="mm-badges-h">${esc(t('mm.badgesTitle'))} <span>${esc(t('mm.badgesCount', { n, total: MM.BADGES.length }))}</span></h2>
          <p class="mh-legend"><i class="mh-lg-off" aria-hidden="true"></i>${esc(t('mm.h.locked'))} <i class="mh-lg-on" aria-hidden="true"></i>${esc(t('mm.badgeGot'))}</p>
        </div>
        <ul class="mh-medals">${items}</ul>
        <p class="mh-tap">${esc(t('mm.h.tap'))}</p>
      </section>`;
}
