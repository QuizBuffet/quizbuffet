// First screen for the host: what Make it social is, then play online (nickname, the one-line
// notice about the signaling server, shown before anything connects) or pass the phone.
import { PARTY } from '../../../data/party.js';
import { partyEsc } from './partyEsc.js';
import { t } from '../../../i18n/t.js';
import { turnEnabled } from '../net/turnEnabled.js';

export function partyChooseHtml(name) {
  return `<p class="party-line">${t('party.intro')}</p>
    <section class="party-choice">
      <h2 class="party-sub">${t('party.online')}</h2>
      <label class="party-label" for="party-me">${t('party.yourName')}</label>
      <input type="text" id="party-me" class="party-input" maxlength="${PARTY.NAME_MAX}" value="${partyEsc(name)}" autocomplete="nickname">
      <p class="party-note">${t('party.onlineNote')}</p>${turnEnabled() ? `<p class="party-note">${t('party.relayNote')}</p>` : ''}
      <button type="button" class="next-btn" data-local="online">${t('party.openRoom')}</button>
    </section>
    <section class="party-choice">
      <h2 class="party-sub">${t('party.pass')}</h2>
      <p class="party-note">${t('party.passNote')}</p>
      <button type="button" class="next-btn" data-local="pass">${t('party.passGo')}</button>
    </section>`;
}
