// A fresh party in the lobby. conn: 'online' (every player on their own phone, connected to
// this host phone) or 'pass' (one phone, players take turns). format: 'rounds' or 'board'.
// Plain JSON, so a pass-the-phone game can be kept in sessionStorage across a reload.
import { PARTY } from '../../../data/party.js';

export function newPartyState({ conn, format = 'rounds', finale = true, scope }) {
  return {
    conn, format, finale, scope,
    rounds: PARTY.DEFAULT_ROUNDS,
    code: '', players: [], phase: 'lobby',
    serial: 0, idx: 0, total: 0, plan: [], board: null, picker: null, turn: 0,
    cur: null, last: null, stand: null, seen: [], winners: null, standWinners: null,
  };
}
