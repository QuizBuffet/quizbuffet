// The chips above a question: the finale round, the board category or the question's topic,
// its points, and "Spicy" with a flame for a hard one (the finale shows its round instead of
// points). With speed: an empty slot partyClock fills with the speed bonus note (online).
import { partyCatLabel } from './partyCatLabel.js';
import { partyEsc } from './partyEsc.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { PARTY_FLAME } from './partyFlame.js';

export function partyHeadHtml(view, speed = false) {
  const m = view.meta || {};
  const chips = [];
  if (m.stand) chips.push(`<span class="pt-chip pt-chip-ink">${t('party.standNum', { n: fmtNum(view.stand?.n + (view.conn === 'online' && view.phase !== 'reveal' ? 1 : 0)) })}</span>`);
  const topic = m.cat ? partyCatLabel(m.cat) : view.q?.dom ? partyEsc(view.q.dom) : '';
  if (topic) chips.push(`<span class="pt-chip pt-chip-green">${topic}</span>`);
  if (!m.stand && m.value) chips.push(`<span class="pt-chip pt-chip-yellow">${t('party.points', { count: m.value, n: fmtNum(m.value) })}</span>`);
  if (m.diff === 'hard') chips.push(`<strong class="pt-chip pt-chip-or party-spicy">${PARTY_FLAME}${t('party.spicy')}</strong>`);
  if (speed && !m.stand) chips.push('<span class="pt-speed" aria-hidden="true"></span>');
  return chips.length ? `<p class="pt-chips">${chips.join('')}</p>` : '';
}
