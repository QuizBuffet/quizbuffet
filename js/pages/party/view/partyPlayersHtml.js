// The live player list (the part of a screen that updates in place): names, scores, and
// short marks for you, answered, out, offline, and whose pick or turn it is. sorted: by score.
// Each row carries data-pid and data-score so animatePartyRows can slide rank changes and count
// scores up; the player who just scored gets is-scorer and a +points tag that flies to the score.
import { partyEsc } from './partyEsc.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { partyComboHtml } from './partyComboHtml.js';
import { t } from '../../../i18n/t.js';

export function partyPlayersHtml(view, sorted = true) {
  const list = sorted ? [...view.players].sort((a, b) => b.score - a.score) : view.players;
  const answered = new Set(view.phase === 'q' ? view.answered : []);
  const lis = list.map(p => {
    const marks = [
      view.conn === 'online' && p.id === view.me ? t('party.you') : '',
      answered.has(p.id) ? t('party.markAnswered') : '',
      p.out ? t('party.out') : '',
      !p.on ? t('party.offline') : '',
      view.phase === 'board' && p.id === view.picker ? t('party.markPick') : '',
    ].filter(Boolean).join(', ');
    const scored = view.phase === 'reveal' && view.reveal?.winner === p.id && view.reveal.gained > 0;
    const gain = scored ? `<span class="party-gain" aria-hidden="true">+${fmtNum(view.reveal.gained)}</span>` : '';
    return `<li class="party-player${p.out ? ' is-out' : ''}${scored ? ' is-scorer' : ''}" data-pid="${partyEsc(p.id)}">${partyAvatarHtml(p.name)}<span class="party-pname">${partyEsc(p.name)}${partyComboHtml(p.streak)}${marks ? ` <small>(${marks})</small>` : ''}</span><span class="party-pscore" data-score="${p.score}">${gain}<span class="party-pnum">${fmtNum(p.score)}</span></span></li>`;
  }).join('');
  return `<h2 class="party-sub">${t('party.players', { count: view.players.length })}</h2><ol class="party-players">${lis}</ol>`;
}
