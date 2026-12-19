// Start (or restart) a game with the lobby's players and settings: scores back to zero,
// the question plan or board built, then the first step. A pass-the-phone game rounds the
// question count up to full laps so everyone gets the same number of turns.
import { partyPlan } from './partyPlan.js';
import { partyBoard } from './partyBoard.js';
import { partyNextStep } from './partyNextStep.js';

export function partyNewGame(state, pool, now) {
  const p = state.players.length;
  state.players.forEach(pl => { Object.assign(pl, { score: 0, out: false, streak: 0, best: 0, fast: null, spicy: 0 }); });
  Object.assign(state, { serial: 0, idx: 0, turn: 0, cur: null, last: null, stand: null, seen: [], winners: null, standWinners: null, endSent: false });
  if (state.format === 'board') {
    state.board = partyBoard(pool, state.scope.endsWith('--__mix__'));
    state.total = state.board.cats.length * 4;
    state.picker = state.players[0].id;
    state.plan = [];
  } else {
    const want = state.conn === 'pass' ? Math.ceil(state.rounds / p) * p : state.rounds;
    state.plan = partyPlan(pool, Math.min(want, pool.length));
    state.total = state.plan.length;
    state.board = null;
  }
  partyNextStep(state, pool, now);
}
