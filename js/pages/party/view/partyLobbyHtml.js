// Online lobby. Host: the room code, the QR code (drawn after), the join address, settings,
// the players so far and Start; after PARTY.CONNECT_MS with nobody in, "Nobody has joined yet" (mobile data advice)
// and pass the phone. A player: who is in and the host's settings, waiting for Start.
import { PARTY } from '../../../data/party.js';
import { partySettingsHtml } from './partySettingsHtml.js';
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { partyNames } from './partyNames.js';
import { partyEsc } from './partyEsc.js';
import { partyNetHtml } from './partyNetHtml.js';
import { t } from '../../../i18n/t.js';

export function partyLobbyHtml(view, ui) {
  if (!ui.host) {
    return `<p class="party-big" role="status">${t('party.joined', { name: partyNames(view, [view.me]) })}</p>
      ${partySettingsHtml(view, false)}
      <div class="party-live">${partyPlayersHtml(view, false)}</div>`;
  }
  if (ui.net === 'checking' || ui.net === 'blocked') return partyNetHtml(ui.check, true);
  if (ui.net === 'failed') {
    return `<p class="party-big" role="alert">${t('party.failed')}</p>
      <p class="party-line">${t('party.tryWifiNote')}</p>
      <button type="button" class="next-btn" data-local="pass">${t('party.passInstead')}</button>`;
  }
  if (!view.code) return `<p class="party-big" role="status">${t('party.connecting')}</p>`;
  const enough = view.players.length >= PARTY.MIN_PLAYERS;
  const shown = view.link.replace(/^https?:\/\//, '').replace(/\?.*$/, '');
  const hint = ui.hint && view.players.length < PARTY.MIN_PLAYERS
    ? `<div class="party-hint" role="status"><p><strong>${t('party.tryWifi')}</strong> ${t('party.tryWifiNote')}</p>
       <button type="button" class="party-link-btn" data-local="pass">${t('party.passInstead')}</button></div>` : '';
  return `<div class="party-room">
      <div><p class="party-sub">${t('party.code')}</p><p class="party-code">${view.code}</p>
        <p class="party-line">${t('party.joinAt', { url: `<a href="${partyEsc(view.link)}">${partyEsc(shown)}</a>` })}</p></div>
      <div class="party-qr" aria-label="${t('party.qrAlt', { code: view.code })}" role="img"></div>
    </div>
    <p class="party-line">${t('party.best')}</p>
    ${ui.check?.relayed ? `<p class="party-line" role="status">${t('party.netRelay')}</p>` : ''}
    ${hint}
    ${partySettingsHtml(view, true)}
    <div class="party-live">${partyPlayersHtml(view, false)}</div>
    <button type="button" class="next-btn" data-act="start"${enough ? '' : ' disabled'}>${t('party.start')}</button>
    ${enough ? '' : `<p class="party-line">${t('party.waitMore')}</p>`}
    ${hint ? '' : `<button type="button" class="party-link-btn" data-local="pass">${t('party.passInstead')}</button>`}`;
}
