// The top of a result screen: the check medal with confetti (only when `medal`), the heading,
// an optional line under it, and a line for each badge just earned.
import { t } from '../../i18n/t.js';
import { confettiHtml } from './confettiHtml.js';
import { TYP_CHECK } from './typIcons.js';

const MEDAL = `<span class="typ-medal" aria-hidden="true"><svg width="48" height="48" viewBox="0 0 48 48" focusable="false" fill="none" stroke="currentColor" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"><path d="M11 25l9 9 17-19"/></svg></span>`;

export function doneHeadHtml({ title, sub = '', medal = true, badges = [] }) {
  const earned = badges.map(id => `<p class="typ-dn-badge">${TYP_CHECK}${t('typ.badgeNew', { name: t(`typ.badge.${id}`) })}</p>`).join('');
  return `<div class="typ-dn-head">${medal ? confettiHtml() + MEDAL : ''}
      <h3 class="typ-h typ-dn-h" tabindex="-1">${title}</h3>${sub ? `
      <p class="typ-dn-sub">${sub}</p>` : ''}${earned}
    </div>`;
}
