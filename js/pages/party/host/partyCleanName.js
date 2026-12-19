// A nickname as typed, trimmed and capped (PARTY.NAME_MAX), or fallback when empty. Names
// already in the party get a number, so two Sams stay apart on the scoreboard.
import { PARTY } from '../../../data/party.js';

export function partyCleanName(raw, fallback, taken = []) {
  const base = String(raw ?? '').replace(/\s+/g, ' ').trim().slice(0, PARTY.NAME_MAX) || fallback;
  let name = base;
  for (let i = 2; taken.includes(name); i++) name = `${base.slice(0, PARTY.NAME_MAX - 3)} ${i}`;
  return name;
}
