// One tap on an answer. The host applies taps in arrival order, so "first" means first to
// reach the host. Online main game: the first right answer wins the points and closes the
// question; a wrong tap locks that player out of it. Finale: every player still in answers
// once. Pass the phone: only the player whose turn it is. Returns true when the question
// should close now.
import { partyTurnId } from './partyTurnId.js';
import { partyAllIn } from './partyAllIn.js';

export function partyAnswer(state, q, pid, choice, now = Date.now()) {
  const { cur } = state;
  if (state.phase !== 'q' || !cur || !q || cur.answers[pid] !== undefined) return false;
  if (!['a', 'b', 'c', 'd', ''].includes(choice)) return false;
  const player = state.players.find(p => p.id === pid);
  if (!player || (cur.stand && player.out)) return false;
  if (state.conn === 'pass') {
    if (pid !== partyTurnId(state)) return false;
    cur.answers[pid] = choice;
    cur.times[pid] = now - (cur.qAt || now);
    return true;
  }
  cur.answers[pid] = choice;
  if (cur.times) cur.times[pid] = now - (cur.qAt || now);
  if (!cur.stand && choice === q.correct && !cur.first) { cur.first = pid; return true; }
  return partyAllIn(state);
}
