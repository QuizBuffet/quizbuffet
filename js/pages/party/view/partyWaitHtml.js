// On a player's phone (online), wherever the game waits for the host: "Waiting for Ana to press
// Next" (or to start) with the host's nickname (the host is always the first player), in a pill
// with busy dots. On the host's phone the Next button gets a hint instead (partyHostNextHtml).
// Pass the phone has no host, so the plain line is drawn there.
import { partyNames } from './partyNames.js';
import { partyBusyHtml } from './partyBusyHtml.js';
import { t } from '../../../i18n/t.js';

export function partyWaitHtml(view, key = 'party.waitFor') {
  const host = view.players[0];
  if (view.conn !== 'online' || !host) return `<p class="party-wait">${t('party.waitHost')}</p>`;
  return `<p class="party-wait" role="status">${partyBusyHtml()}<span>${t(key, { name: partyNames(view, [host.id]) })}</span></p>`;
}
