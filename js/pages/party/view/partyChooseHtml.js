// First screen for the host: "Pick a way to play". Left, what Make it social is (heading, intro
// and the scoring pills, numbers from js/data/party.js). Right, two tickets: play online (the
// nickname, the one-line notice about the STUN check and PeerJS shown before anything connects,
// the relay note when TURN is on, Open a room) and pass the phone (no internet, Set up players).
// The art is generic: player silhouettes and a phone icon, never invented names.
import { PARTY } from '../../../data/party.js';
import { partyEsc } from './partyEsc.js';
import { partyRulePillsHtml } from './partyRulePillsHtml.js';
import { PT_PERSON, PT_PHONE } from './partyIcons.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { turnEnabled } from '../net/turnEnabled.js';

export function partyChooseHtml(name) {
  const people = [1, 2, 3].map(i => `<span class="pt-gav pt-gav-${i}">${PT_PERSON}</span>`).join('');
  return `<div class="pt-scr pt-pick">
    <div class="pt-pick-copy">
      <p class="pt-chip-o">${t('mode.social')}</p>
      <h2 class="pt-h">${t('party.pickTitle')}</h2>
      <p class="pt-lead">${t('party.pickIntro', { n: fmtNum(PARTY.COMBO_AT), x: fmtNum(PARTY.COMBO_X) })}</p>
      ${partyRulePillsHtml()}
    </div>
    <div class="pt-ways">
      <section class="pt-ticket pt-way" aria-labelledby="pt-way-online">
        <div class="pt-way-art" aria-hidden="true">${people}</div>
        <p class="pt-kick pt-kick-blue">${t('party.onlineKicker')}</p>
        <h3 class="pt-way-h" id="pt-way-online">${t('party.onlineTitle')}</h3>
        <p class="pt-way-p">${t('party.onlineText')}</p>
        <label class="pt-label" for="party-me">${t('party.yourName')}</label>
        <input type="text" id="party-me" class="pt-input" maxlength="${PARTY.NAME_MAX}" value="${partyEsc(name)}" autocomplete="nickname">
        <p class="pt-note">${t('party.onlineNote')}</p>${turnEnabled() ? `<p class="pt-note">${t('party.relayNote')}</p>` : ''}
        <button type="button" class="pt-cta pt-cta-blue" data-local="online">${t('party.openRoom')}</button>
      </section>
      <section class="pt-ticket pt-way" aria-labelledby="pt-way-pass">
        <div class="pt-way-art" aria-hidden="true"><span class="pt-phone-tile">${PT_PHONE}</span></div>
        <p class="pt-kick pt-kick-or">${t('party.passKicker')}</p>
        <h3 class="pt-way-h" id="pt-way-pass">${t('party.passTitle')}</h3>
        <p class="pt-way-p">${t('party.passNote')}</p>
        <button type="button" class="pt-cta" data-local="pass">${t('party.passGo')}</button>
      </section>
    </div>
  </div>`;
}
