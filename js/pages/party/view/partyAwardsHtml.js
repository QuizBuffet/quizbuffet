// End-of-game awards, above the podium: Fastest finger (quickest right answer, timed on the host
// phone), Best streak (most wins in a row) and Spiciest (most hard questions right). An award
// nobody earned is left out; ties name everyone tied.
import { partyNames } from './partyNames.js';
import { PARTY_FLAME } from './partyFlame.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

const BOLT = '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false"><path fill="currentColor" d="M9.6 0 2.4 9.2h4.7L5.9 16l7.7-9.6H8.8z"/></svg>';
const CHAIN = '<svg viewBox="0 0 16 16" width="18" height="18" aria-hidden="true" focusable="false"><path fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" d="M6.5 9.5l3-3M5 7.5 3.6 8.9a2.6 2.6 0 0 0 3.6 3.6L8.5 11M11 8.5l1.4-1.4a2.6 2.6 0 0 0-3.6-3.6L7.5 5"/></svg>';

function best(view, key, low = false) {
  const vals = view.players.map(p => p[key]).filter(v => v != null && (low || v > 0));
  if (!vals.length) return null;
  const top = low ? Math.min(...vals) : Math.max(...vals);
  return { top, ids: view.players.filter(p => p[key] === top).map(p => p.id) };
}

export function partyAwardsHtml(view) {
  const fast = best(view, 'fast', true);
  const streak = best(view, 'best');
  const spicy = best(view, 'spicy');
  const rows = [
    fast && [BOLT, t('party.awardFast'), t('party.awardFastVal', { names: partyNames(view, fast.ids), s: fmtNum(Math.max(0.1, Math.round(fast.top / 100) / 10)) })],
    streak && streak.top > 1 && [CHAIN, t('party.awardStreak'), t('party.awardStreakVal', { names: partyNames(view, streak.ids), n: fmtNum(streak.top) })],
    spicy && [PARTY_FLAME, t('party.awardSpicy'), t('party.awardSpicyVal', { names: partyNames(view, spicy.ids), count: spicy.top, n: fmtNum(spicy.top) })],
  ].filter(Boolean);
  if (!rows.length) return '';
  return `<h2 class="party-sub">${t('party.awards')}</h2><ul class="party-awards">${rows.map(([icon, title, val], i) =>
    `<li class="party-award" style="--i:${i}"><span class="party-award-ico">${icon}</span><span><strong>${title}</strong> ${val}</span></li>`).join('')}</ul>`;
}
