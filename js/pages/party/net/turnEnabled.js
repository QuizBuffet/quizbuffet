// True when the owner has filled in PARTY.TURN (js/data/party.js) with a Metered app name and
// credential API key. Empty values keep online play on public STUN only, exactly as before.
import { PARTY } from '../../../data/party.js';

export function turnEnabled() {
  const c = PARTY.TURN || {};
  return c.provider === 'metered' && !!c.app && !!c.apiKey;
}
