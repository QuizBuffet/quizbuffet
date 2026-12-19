// On a player's phone (online), wherever the game waits for the host to move on: "Waiting for
// Ana to press Next" with the host's nickname (the host is always the first player). On the
// host's phone the Next button gets a hint instead (partyHostHintHtml). Pass the phone has no
// host, so neither is drawn there.
import { partyNames } from './partyNames.js';
import { t } from '../../../i18n/t.js';

export function partyWaitHtml(view, key = 'party.waitFor') {
  const host = view.players[0];
  if (view.conn !== 'online' || !host) return `<p class="party-line">${t('party.waitHost')}</p>`;
  return `<p class="party-wait" role="status">${t(key, { name: partyNames(view, [host.id]) })}</p>`;
}
