// "At the table" in the online lobby: one row per real player who has joined (avatar, nickname,
// tags HOST, YOU, JOINED or OFFLINE) and, while seats are left, a dashed "Waiting for more" slot.
// No invented players: the count is the real one, out of PARTY.MAX_PLAYERS.
import { PARTY } from '../../../data/party.js';
import { partyEsc } from './partyEsc.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { PT_PLUS } from './partyIcons.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partySeatsHtml(view) {
  const host = view.players[0]?.id;
  const rows = view.players.map(p => {
    const tags = [p.id === host && t('party.tagHost'), p.id === view.me && t('party.you'), p.id !== host && p.id !== view.me && t(p.on ? 'party.tagJoined' : 'party.offline')].filter(Boolean);
    return `<li class="party-player pt-seat${p.on ? '' : ' is-away'}" data-pid="${partyEsc(p.id)}">${partyAvatarHtml(p.name)}<span class="pt-seat-name">${partyEsc(p.name)}</span><span class="pt-tags">${tags.map(x => `<span class="pt-tag">${x}</span>`).join('')}</span></li>`;
  }).join('');
  const wait = view.players.length < PARTY.MAX_PLAYERS ? `<li class="pt-seat pt-seat-wait"><span class="pt-seat-plus" aria-hidden="true">${PT_PLUS}</span>${t('party.waitingMore')}</li>` : '';
  return `<div class="pt-side-head"><h2 class="pt-h3">${t('party.atTable')}</h2><span class="pt-side-note">${t('party.seats', { n: fmtNum(view.players.length), max: fmtNum(PARTY.MAX_PLAYERS) })}</span></div>
    <ol class="pt-seats">${rows}${wait}</ol>`;
}
