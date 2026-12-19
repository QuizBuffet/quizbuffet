// The live player list (the part of a screen that updates in place): names, scores, and
// short marks for you, answered, out, offline, and whose pick or turn it is. sorted: by score.
import { partyEsc } from './partyEsc.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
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
    return `<li class="party-player${p.out ? ' is-out' : ''}"><span class="party-pname">${partyEsc(p.name)}${marks ? ` <small>(${marks})</small>` : ''}</span><span class="party-pscore">${fmtNum(p.score)}</span></li>`;
  }).join('');
  return `<h2 class="party-sub">${t('party.players', { count: view.players.length })}</h2><ol class="party-players">${lis}</ol>`;
}
