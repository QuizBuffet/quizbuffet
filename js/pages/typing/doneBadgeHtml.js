// Result screen card: the badge to aim for next (nextBadge.js), a bar of how far it is and
// the numbers in words; a plain line when every badge is earned.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { nextBadge } from './nextBadge.js';

export function doneBadgeHtml(store, kb, today) {
  const b = nextBadge(store, kb, today);
  if (!b) return `<div class="typ-cc typ-cc-badge"><p class="typ-cc-k">${t('typ.ccBadge')}</p><p class="typ-cc-big typ-cc-serif">${t('typ.ccBadgeAll')}</p></div>`;
  const have = Math.min(b.have, b.n);
  return `<div class="typ-cc typ-cc-badge">
      <p class="typ-cc-k">${t('typ.ccBadge')}</p>
      <p class="typ-cc-big typ-cc-serif">${t(`typ.badge.${b.id}`)}</p>
      <div class="typ-cc-bar" aria-hidden="true"><span style="width:${(have / b.n * 100).toFixed(1)}%"></span></div>
      <p class="typ-cc-note">${t('typ.ccBadgeAt', { have: fmtNum(have), n: fmtNum(b.n), left: fmtNum(b.n - have) })}</p>
    </div>`;
}
