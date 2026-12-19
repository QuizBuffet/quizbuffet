// Winner screen podium: the top three by score on steps (2nd, 1st, 3rd from left to right, 1st
// tallest), each with avatar, nickname and score; the steps rise in turn (CSS, not with reduced
// motion). Visual only (aria-hidden): the winner line and the scoreboard say the same in text.
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { partyEsc } from './partyEsc.js';
import { fmtNum } from '../../../i18n/fmtNum.js';

export function partyPodiumHtml(view) {
  const top = [...view.players].sort((a, b) => b.score - a.score).slice(0, 3);
  const order = [[top[1], 2], [top[0], 1], [top[2], 3]].filter(([p]) => p);
  const steps = order.map(([p, place]) => `<li class="party-step party-step-${place}">
      ${partyAvatarHtml(p.name)}<span class="party-step-name">${partyEsc(p.name)}</span>
      <span class="party-step-score">${fmtNum(p.score)}</span><span class="party-step-block">${place}</span></li>`).join('');
  return `<ol class="party-podium" aria-hidden="true">${steps}</ol>`;
}
