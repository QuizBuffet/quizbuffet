// The live leaderboard (the part of a screen that updates in place): rank, avatar, nickname with
// the combo flame and short marks (you, answered, out, offline, picks), a bar for the score
// against the leader's, and the score. sorted: by score. Each row carries data-pid and
// data-score so animatePartyRows can slide rank changes and count scores up; the player who just
// scored gets is-scorer and a +points tag that flies to the score.
import { partyEsc } from './partyEsc.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { partyComboHtml } from './partyComboHtml.js';
import { partyHue } from './partyHue.js';
import { t } from '../../../i18n/t.js';

export function partyPlayersHtml(view, sorted = true) {
  const list = sorted ? [...view.players].sort((a, b) => b.score - a.score) : view.players;
  const answered = new Set(view.phase === 'q' ? view.answered : []);
  const top = Math.max(0, ...view.players.map(p => p.score));
  const lis = list.map((p, i) => {
    const marks = [
      view.conn === 'online' && p.id === view.me ? t('party.you') : '',
      answered.has(p.id) ? t('party.markAnswered') : '',
      p.out ? t('party.out') : '',
      !p.on ? t('party.offline') : '',
      view.phase === 'board' && p.id === view.picker ? t('party.markPick') : '',
    ].filter(Boolean).join(', ');
    const scored = view.phase === 'reveal' && view.reveal?.winner === p.id && view.reveal.gained > 0;
    const gain = scored ? `<span class="party-gain" aria-hidden="true">+${fmtNum(view.reveal.gained)}</span>` : '';
    const rank = sorted ? list.findIndex(x => x.score === p.score) + 1 : i + 1;
    const pct = top ? Math.round((p.score / top) * 100) : 0;
    return `<li class="party-player pt-lb-row${p.out ? ' is-out' : ''}${scored ? ' is-scorer' : ''}${p.id === view.me && view.conn === 'online' ? ' is-me' : ''}" data-pid="${partyEsc(p.id)}" style="--h:${partyHue(p.name)}">
      <span class="pt-rank" aria-hidden="true">${fmtNum(rank)}</span>${partyAvatarHtml(p.name)}
      <span class="pt-lb-mid"><span class="party-pname">${partyEsc(p.name)}${partyComboHtml(p.streak)}${marks ? ` <small>(${marks})</small>` : ''}</span><span class="pt-bar" aria-hidden="true"><i style="width:${pct}%"></i></span></span>
      <span class="party-pscore" data-score="${p.score}">${gain}<span class="party-pnum">${fmtNum(p.score)}</span></span></li>`;
  }).join('');
  return `<ol class="party-players pt-lb" aria-label="${t('party.players', { count: view.players.length })}">${lis}</ol>`;
}

