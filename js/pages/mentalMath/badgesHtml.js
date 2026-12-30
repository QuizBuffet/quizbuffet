// The badges as round medals (owner redesign 2026-12-30): locked ones a dashed outline, earned
// ones solid gold, a short mark inside. Each medal is a button that shows how to earn it
// (aria-expanded): on a phone the lines are hidden until a medal is tapped (bindMedals.js); on
// wider screens they always show and the medals say so (syncMedals.js).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM } from '../../data/mentalMath.js';
import { MM_COUNTS } from '../../data/mentalMathCounts.js';
import { esc } from './esc.js';

function mark(id) {
  const m = id.match(/^(combo|score|plays|streak)(\d+)$/);
  if (!m) return { first: '1', perfect: `${MM.SET}/${MM.SET}`, topic: t('mm.h.mark.topic'), book: String(MM_COUNTS.lessons.length), daily: t('mm.h.mark.daily') }[id] || '';
  const n = Number(m[2]);
  if (m[1] === 'combo') return `x${n}`;
  if (m[1] === 'streak') return t('mm.h.mark.days', { n });
  return n >= 1000 ? `${n / 1000}K` : fmtNum(n);
}

export function badgesHtml(bd) {
  const n = MM.BADGES.filter(id => bd[id]).length;
  const items = MM.BADGES.map(id => {
    const got = !!bd[id];
    return `<li class="${got ? 'mh-won' : ''}"><button type="button" class="mh-medal" aria-expanded="false" aria-controls="mh-bd-${id}"><span class="mh-coin" aria-hidden="true">${esc(mark(id))}</span><span class="mh-bname">${esc(t(`mm.badge.${id}`))}</span><span class="mm-sr">${esc(t(got ? 'mm.badgeGot' : 'mm.h.locked'))}</span></button><span class="mh-bdesc" id="mh-bd-${id}">${esc(t(`mm.badge.${id}.how`))}</span></li>`;
  }).join('');
  return `<section class="mh-badges" aria-labelledby="mm-badges-h">
        <div class="mh-bhead">
          <h2 id="mm-badges-h">${esc(t('mm.badgesTitle'))} <span>${esc(t('mm.badgesCount', { n, total: MM.BADGES.length }))}</span></h2>
          <p class="mh-legend"><i class="mh-lg-off" aria-hidden="true"></i>${esc(t('mm.h.locked'))} <i class="mh-lg-on" aria-hidden="true"></i>${esc(t('mm.badgeGot'))}</p>
        </div>
        <ul class="mh-medals">${items}</ul>
        <p class="mh-tap">${esc(t('mm.h.tap'))}</p>
      </section>`;
}
