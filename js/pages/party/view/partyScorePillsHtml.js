// Every player's score as a row of pills (pass the phone hand-off), in turn order. Rows carry
// data-pid and data-score like the leaderboard, so scores count up after a reveal.
import { partyEsc } from './partyEsc.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyScorePillsHtml(view) {
  const lis = view.players.map(p => `<li class="party-player pt-pill pt-spill${p.out ? ' is-out' : ''}${p.id === view.turn ? ' is-turn' : ''}" data-pid="${partyEsc(p.id)}">${partyAvatarHtml(p.name)}<span class="party-pname">${partyEsc(p.name)}</span><span class="party-pscore" data-score="${p.score}"><span class="party-pnum">${fmtNum(p.score)}</span></span></li>`).join('');
  return `<ol class="pt-spills" aria-label="${t('party.players', { count: view.players.length })}">${lis}</ol>`;
}
