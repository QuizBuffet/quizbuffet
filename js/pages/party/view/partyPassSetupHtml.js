// Pass the phone lobby: one nickname box per player (2 to PARTY.MAX_PLAYERS), settings, Start.
// Works with no network at all.
import { PARTY } from '../../../data/party.js';
import { partySettingsHtml } from './partySettingsHtml.js';
import { partyEsc } from './partyEsc.js';
import { t } from '../../../i18n/t.js';

export function partyPassSetupHtml(view, names) {
  const rows = names.map((n, i) => `<li class="party-name-row"><label class="party-sr" for="party-name-${i}">${t('party.playerN', { n: i + 1 })}</label>
      <input type="text" id="party-name-${i}" class="party-input" maxlength="${PARTY.NAME_MAX}" value="${partyEsc(n)}" placeholder="${t('party.playerN', { n: i + 1 })}" data-name autocomplete="off">
      ${names.length > PARTY.MIN_PLAYERS ? `<button type="button" class="party-x" data-local="remove" data-i="${i}" aria-label="${t('party.removePlayer', { n: i + 1 })}">×</button>` : ''}</li>`).join('');
  return `<p class="party-head">${t('party.pass')}</p>
    <p class="party-line">${t('party.passNote')}</p>
    <ol class="party-names">${rows}</ol>
    ${names.length < PARTY.MAX_PLAYERS ? `<button type="button" class="party-link-btn" data-local="add">${t('party.addPlayer')}</button>` : ''}
    ${partySettingsHtml(view, true)}
    <button type="button" class="next-btn" data-local="passStart">${t('party.start')}</button>`;
}
