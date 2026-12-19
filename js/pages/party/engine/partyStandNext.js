// Finale, last player standing (Sudden Death rules: one miss and you are out). Online every
// player still in answers the same question; pass the phone goes round in laps, one question
// each. Questions climb in difficulty with Sudden Death's own picker. Ends when one player is
// left or after PARTY.STAND_MAX questions (laps).
import { PARTY } from '../../../data/party.js';
import { pickQuestion } from '../../quiz/sudden/pickQuestion.js';
import { sdKey } from '../../quiz/sudden/sdKey.js';
import { partyOpen } from './partyOpen.js';
import { partyFinish } from './partyFinish.js';

export function partyStandNext(state, pool, now) {
  const { stand } = state;
  const alive = state.players.filter(p => !p.out);
  const lapDone = state.conn === 'online' || !stand.lap.length;
  if (lapDone && (alive.length <= 1 || stand.n >= PARTY.STAND_MAX)) { partyFinish(state); return; }
  if (state.conn === 'pass' && !stand.lap.length) { stand.n += 1; stand.lap = alive.map(p => p.id); stand.missed = []; }
  if (state.conn === 'pass' && state.phase !== 'handoff') { state.phase = 'handoff'; return; }
  const run = { seen: state.seen, streak: (state.conn === 'online' ? stand.n : stand.n - 1) * PARTY.STAND_STEP };
  const q = pickQuestion(pool, run);
  state.seen = run.seen;
  state.seen.push(sdKey(q));
  partyOpen(state, pool, sdKey(q), now, { stand: true });
}
