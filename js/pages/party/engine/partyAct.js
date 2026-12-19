// The host's one reducer: applies an action from the host's own screen (from === hostId) or
// from a player's phone, in arrival order. Players may only answer and, when it is their pick,
// choose a board cell; everything else is the host's. Returns true when the state changed.
import { PARTY } from '../../../data/party.js';
import { sdKey } from '../../quiz/sudden/sdKey.js';
import { partyNewGame } from './partyNewGame.js';
import { partyNextStep } from './partyNextStep.js';
import { partyStandNext } from './partyStandNext.js';
import { partyOpen } from './partyOpen.js';
import { partyAnswer } from './partyAnswer.js';
import { partyClose } from './partyClose.js';
import { partyAllIn } from './partyAllIn.js';

export function partyAct(state, pool, { type, data = {} }, from, hostId, now) {
  const host = from === hostId;
  const q = state.cur ? pool.find(x => sdKey(x) === state.cur.k) : null;
  switch (type) {
    case 'answer':
      if (data.n !== state.serial || !state.cur || state.cur.answers[from] !== undefined) return false;
      if (partyAnswer(state, q, from, String(data.c ?? ''), now)) { partyClose(state, q); return true; }
      return state.cur.answers[from] !== undefined;
    case 'pick': {
      if (state.phase !== 'board' || (!host && from !== state.picker)) return false;
      const cat = state.board.cats[data.col];
      const cell = cat?.cells[data.row];
      if (!cell || cell.used) return false;
      partyOpen(state, pool, cell.k, now, { value: cell.v, cat: data.col });
      return true;
    }
    case 'tick':
      if (state.phase === 'count' && now >= state.cur.endsAt) {
        state.phase = 'q';
        state.cur.endsAt = now + PARTY.QUESTION_MS;
        state.cur.qAt = now;
        return true;
      }
      if (state.phase === 'q' && state.conn === 'online' && now >= state.cur.endsAt) { partyClose(state, q); return true; }
      return false;
    case 'drop':
      if (state.phase !== 'q' || !q || state.conn !== 'online' || !partyAllIn(state)) return false;
      partyClose(state, q);
      return true;
  }
  if (!host) return false;
  switch (type) {
    case 'settings':
      if (state.phase !== 'lobby') return false;
      if (['rounds', 'board'].includes(data.format)) state.format = data.format;
      if (PARTY.ROUNDS.includes(Number(data.rounds))) state.rounds = Number(data.rounds);
      if (typeof data.finale === 'boolean') state.finale = data.finale;
      return true;
    case 'start':
    case 'again':
      if (state.players.length < PARTY.MIN_PLAYERS || (type === 'start' && state.phase !== 'lobby') || (type === 'again' && state.phase !== 'over')) return false;
      partyNewGame(state, pool, now);
      return true;
    case 'lobby':
      if (state.phase !== 'over') return false;
      state.players = state.players.filter(p => p.on);
      state.phase = 'lobby';
      return true;
    case 'ready':
      if (state.phase !== 'handoff') return false;
      if (state.stand) partyStandNext(state, pool, now);
      else if (state.format === 'board') { state.picker = state.players[state.turn % state.players.length].id; state.phase = 'board'; }
      else partyOpen(state, pool, state.plan[state.idx], now);
      return true;
    case 'next':
      if (state.phase === 'standIntro') state.stand = { n: 0, lap: [], missed: [] };
      else if (state.phase !== 'reveal') return false;
      partyNextStep(state, pool, now);
      return true;
  }
  return false;
}
