// A short room code from letters and digits that are hard to mix up (no I, L, O, 0, 1).
import { PARTY } from '../../../data/party.js';

export function roomCode() {
  const pick = new Uint32Array(PARTY.CODE_LEN);
  crypto.getRandomValues(pick);
  return [...pick].map(n => PARTY.CODE_CHARS[n % PARTY.CODE_CHARS.length]).join('');
}
