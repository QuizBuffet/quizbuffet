// Opens a question: online it starts with the countdown (the host's timer then shows it),
// pass the phone shows it straight away to the player holding the phone. value: points from
// the question's difficulty (board: the cell's row).
import { PARTY } from '../../../data/party.js';
import { sdKey } from '../../quiz/sudden/sdKey.js';

export function partyOpen(state, pool, k, now, { value, cat = null, stand = false } = {}) {
  const q = pool.find(x => sdKey(x) === k);
  state.serial += 1;
  state.cur = {
    k, cat, stand, answers: {}, first: null,
    value: value ?? PARTY.VALUES[q?.difficulty] ?? PARTY.VALUES.medium,
    endsAt: state.conn === 'online' ? now + PARTY.COUNTDOWN_MS : 0,
    // qAt: when the question shows (pass: now; online: set by the tick that ends the countdown);
    // times: each answer's ms since then, on the host's clock. double: the last question.
    qAt: state.conn === 'online' ? 0 : now, times: {},
    double: !stand && (state.format === 'board'
      ? state.board.cats.reduce((n, c) => n + c.cells.filter(x => !x.used).length, 0) === 1
      : state.idx === state.total - 1),
  };
  state.last = null;
  state.phase = state.conn === 'online' ? 'count' : 'q';
}
