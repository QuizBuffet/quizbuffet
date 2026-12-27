// "Badges to collect": one medal per TYPING.BADGES entry. An earned badge is filled and says
// the day it was earned; a locked one is a dashed ring that says how far it is.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtDate } from '../../i18n/fmtDate.js';
import { dayDate } from './dayDate.js';
import { badgeStates } from './badgeStates.js';

export function badgesHtml(store, kb, today) {
  const all = badgeStates(store, kb, today);
  const got = all.filter(b => b.earned).length;
  return `<p class="typ-bd-sum">${t('typ.badgesSum', { got: fmtNum(got), n: fmtNum(all.length) })}</p>
    <ul class="typ-bds">${all.map(b => `
      <li class="typ-bd typ-bd-${b.hue}${b.earned ? ' typ-bd-on' : ''}">
        <span class="typ-bd-face" aria-hidden="true">${b.face || t('typ.badge.book1.face')}</span>
        <strong class="typ-bd-name">${t(`typ.badge.${b.id}`)}</strong>
        <span class="typ-bd-note">${b.earned ? t('typ.badgeEarned', { date: fmtDate(dayDate(b.earned), 'short') })
    : b.kind === 'wpm' ? (b.have ? t('typ.badgeBest', { n: fmtNum(b.have) }) : t('typ.badgeLocked'))
      : t(`typ.badgeToGo.${b.kind}`, { count: b.n - b.have, n: fmtNum(b.n - b.have) })}</span>
      </li>`).join('')}
    </ul>`;
}
