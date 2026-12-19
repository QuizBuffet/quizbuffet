// What comes after the lobby or a reveal: the next question (rounds), the board (board
// format), the finale rules screen, the next finale question, or the winner screen.
// Pass the phone puts a "pass the phone to <name>" screen before every turn.
import { partyOpen } from './partyOpen.js';
import { partyFinish } from './partyFinish.js';
import { partyStandNext } from './partyStandNext.js';

export function partyNextStep(state, pool, now) {
  if (state.stand) { partyStandNext(state, pool, now); return; }
  const left = state.format === 'board'
    ? state.board.cats.some(c => c.cells.some(x => !x.used))
    : state.idx < state.total;
  if (left) {
    if (state.conn === 'pass') { state.phase = 'handoff'; return; }
    if (state.format === 'board') { state.phase = 'board'; return; }
    partyOpen(state, pool, state.plan[state.idx], now);
    return;
  }
  if (state.finale && state.players.length >= 2) { state.phase = 'standIntro'; return; }
  partyFinish(state);
}
