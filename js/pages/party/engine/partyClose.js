// Closes the open question (right answer in, everyone answered, or time up) and fills
// state.last for the reveal: the right answer, who scored, and in the finale who is out.
// A finale question (online) or lap (pass) that every remaining player missed knocks nobody
// out, so the finale always ends with a survivor. Main-game points come from award() below.
import { partyTurnId } from './partyTurnId.js';
import { partyScore } from './partyScore.js';
import { partyLeader } from './partyLeader.js';

export function partyClose(state, q) {
  const { cur } = state;
  const last = { k: cur.k, correct: q.correct, winner: null, gained: 0, chosen: { ...cur.answers }, out: [], allMissed: false, stand: cur.stand, value: cur.value, cat: cur.cat };
  if (state.conn === 'pass') {
    const pid = partyTurnId(state);
    const right = cur.answers[pid] === q.correct;
    last.player = pid;
    if (!cur.stand && !right) { const p = state.players.find(x => x.id === pid); if (p) p.streak = 0; }
    if (cur.stand) {
      state.stand.lap.shift();
      if (!right) state.stand.missed.push(pid);
      if (!state.stand.lap.length) settleOut(state, state.stand.missed, last);
    } else {
      if (right) last.winner = pid;
      state.turn += 1;
    }
  } else if (cur.stand) {
    const missed = state.players.filter(p => !p.out && cur.answers[p.id] !== q.correct).map(p => p.id);
    state.stand.n += 1;
    settleOut(state, missed, last);
  } else if (cur.first) {
    last.winner = cur.first;
  }
  if (!cur.stand) {
    const before = partyLeader(state.players);
    if (state.conn === 'online') state.players.forEach(p => { if (p.id !== last.winner) p.streak = 0; });
    if (last.winner) award(state, q, cur, last);
    const after = partyLeader(state.players);
    if (after && after !== before) last.leadChange = after;
  }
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

// The winner's points (partyScore: value, speed bonus, combo, last-question double) and the
// stats the awards read: streak and best streak, fastest right answer, hard ones right.
function award(state, q, cur, last) {
  const p = state.players.find(x => x.id === last.winner);
  const ms = cur.times?.[p.id] ?? null;
  p.streak = (p.streak || 0) + 1;
  p.best = Math.max(p.best || 0, p.streak);
  if (ms != null) p.fast = p.fast == null ? ms : Math.min(p.fast, ms);
  if (q.difficulty === 'hard') p.spicy = (p.spicy || 0) + 1;
  Object.assign(last, partyScore(cur.value, ms, p.streak, cur.double), { streak: p.streak, ms });
  p.score += last.gained;
}

function settleOut(state, missed, last) {
  const alive = state.players.filter(p => !p.out);
  if (missed.length && missed.length === alive.length) { last.allMissed = true; return; }
  missed.forEach(id => { state.players.find(p => p.id === id).out = true; });
  last.out = missed;
}
