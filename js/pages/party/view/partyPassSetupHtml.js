// Pass the phone lobby: a ticket with one nickname box per player (2 to PARTY.MAX_PLAYERS, each
// with the avatar its name will get), the GAME and HOW YOU SCORE panels, and Start pinned at the
// bottom on phones. Works with no network at all.
import { PARTY } from '../../../data/party.js';
import { partySettingsHtml } from './partySettingsHtml.js';
import { partyScoringHtml } from './partyScoringHtml.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { partyEsc } from './partyEsc.js';
import { PT_PLUS, PT_CROSS } from './partyIcons.js';
import { t } from '../../../i18n/t.js';

export function partyPassSetupHtml(view, names) {
  const rows = names.map((n, i) => `<li class="party-name-row">${partyAvatarHtml(n || t('party.playerN', { n: i + 1 }))}<label class="party-sr" for="party-name-${i}">${t('party.playerN', { n: i + 1 })}</label>
      <input type="text" id="party-name-${i}" class="pt-input" maxlength="${PARTY.NAME_MAX}" value="${partyEsc(n)}" placeholder="${t('party.playerN', { n: i + 1 })}" data-name autocomplete="off">
      ${names.length > PARTY.MIN_PLAYERS ? `<button type="button" class="pt-x" data-local="remove" data-i="${i}" aria-label="${t('party.removePlayer', { n: i + 1 })}">${PT_CROSS}</button>` : ''}</li>`).join('');
  return `<div class="pt-scr pt-lobby pt-setup">
    <div class="pt-lobby-body">
      <section class="pt-ticket pt-room pt-names-card"><div class="pt-room-copy">
        <p class="pt-kick pt-kick-or">${t('party.passKicker')}</p>
        <h2 class="pt-h2">${t('party.passTitle')}</h2>
        <p class="pt-room-p">${t('party.passNote')}</p>
        <ol class="party-names">${rows}</ol>
        ${names.length < PARTY.MAX_PLAYERS ? `<button type="button" class="pt-btn-line" data-local="add">${PT_PLUS}${t('party.addPlayer')}</button>` : ''}
      </div></section>
      ${partySettingsHtml(view, true)}
      ${partyScoringHtml()}
    </div>
    <div class="pt-foot pt-lobby-foot"><button type="button" class="pt-cta pt-cta-wide" data-local="passStart">${t('party.start')}</button></div>
  </div>`;
}
