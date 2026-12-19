// Closes the open question (right answer in, everyone answered, or time up) and fills
// state.last for the reveal: the right answer, who scored, and in the finale who is out.
// A finale question (online) or lap (pass) that every remaining player missed knocks nobody
// out, so the finale always ends with a survivor.
import { partyTurnId } from './partyTurnId.js';

export function partyClose(state, q) {
  const { cur } = state;
  const last = { k: cur.k, correct: q.correct, winner: null, gained: 0, chosen: { ...cur.answers }, out: [], allMissed: false, stand: cur.stand, value: cur.value, cat: cur.cat };
  if (state.conn === 'pass') {
    const pid = partyTurnId(state);
    const right = cur.answers[pid] === q.correct;
    last.player = pid;
    if (cur.stand) {
      state.stand.lap.shift();
      if (!right) state.stand.missed.push(pid);
      if (!state.stand.lap.length) settleOut(state, state.stand.missed, last);
    } else {
      if (right) { last.winner = pid; last.gained = cur.value; }
      state.turn += 1;
    }
  } else if (cur.stand) {
    const missed = state.players.filter(p => !p.out && cur.answers[p.id] !== q.correct).map(p => p.id);
    state.stand.n += 1;
    settleOut(state, missed, last);
  } else if (cur.first) {
    last.winner = cur.first;
    last.gained = cur.value;
  }
  if (last.winner) state.players.find(p => p.id === last.winner).score += last.gained;
  if (!cur.stand) {
    if (state.format === 'board') {
      const cell = state.board.cats.flatMap(c => c.cells).find(x => x.k === cur.k && !x.used);
      if (cell) cell.used = true;
      if (last.winner && state.conn === 'online') state.picker = last.winner;
    }
    state.idx += 1;
  }
  state.cur = null;
  state.last = last;
  state.phase = 'reveal';
}

function settleOut(state, missed, last) {
  const alive = state.players.filter(p => !p.out);
  if (missed.length && missed.length === alive.length) { last.allMissed = true; return; }
  missed.forEach(id => { state.players.find(p => p.id === id).out = true; });
  last.out = missed;
}
