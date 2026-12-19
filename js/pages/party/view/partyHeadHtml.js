// The line above a question: which question, the board category, its points, and "Spicy"
// for a hard one with a flame (the finale shows its own count instead of points), under a
// "Last question: double points" banner on the last one.
import { partyCatLabel } from './partyCatLabel.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { PARTY } from '../../../data/party.js';
import { PARTY_FLAME } from './partyFlame.js';

export function partyHeadHtml(view) {
  const m = view.meta || {};
  const bits = [m.stand ? t('party.standNum', { n: fmtNum(view.stand?.n + (view.conn === 'online' && view.phase !== 'reveal' ? 1 : 0)) })
    : t('party.qNum', { n: fmtNum(view.num), total: fmtNum(view.total) })];
  if (m.cat) bits.push(partyCatLabel(m.cat));
  if (!m.stand && m.value) bits.push(t('party.points', { count: m.value, n: fmtNum(m.value) }));
  if (m.diff === 'hard') bits.push(`<strong class="party-spicy">${PARTY_FLAME}${t('party.spicy')}</strong>`);
  const double = m.double ? `<p class="party-double" role="status">${t('party.doubleBanner', { x: fmtNum(PARTY.LAST_X) })}</p>` : '';
  return `${double}<p class="party-head">${bits.join(' · ')}</p>`;
}
