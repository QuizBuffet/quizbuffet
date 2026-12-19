// Sounds and haptics for what just changed between two views of the same party (the previous
// one this phone drew, and the new one): a player joining the lobby, the countdown going to the
// question, someone buzzing in, my wrong tap, the reveal (right, wrong, combo, lead change, the
// points tally), and the winner fanfare. The countdown ticks come from partyClock.
import { PARTY } from '../../../data/party.js';
import { partySound } from './partySound.js';

export function partyMoments(prev, view) {
  if (!prev) return;
  const same = prev.serial === view.serial;
  if (view.phase === 'lobby' && view.players.length > prev.players.length) partySound('pop');
  if (view.phase === 'q' && prev.phase === 'count' && same) partySound('go');
  if (view.phase === 'q' && same && prev.phase === 'q') {
    if (view.mineWrong && !prev.mineWrong) partySound('wrong');
    else if (view.answered.length > prev.answered.length) partySound('buzz');
  }
  if (view.phase === 'reveal' && prev.phase !== 'reveal') {
    const r = view.reveal || {};
    if (r.stand) partySound(r.out?.length ? 'wrong' : 'correct');
    else if (r.winner) {
      partySound('correct');
      setTimeout(() => partySound('tally'), 320);
      if (r.combo && r.streak === PARTY.COMBO_AT) setTimeout(() => partySound('combo'), 700);
      if (r.leadChange) setTimeout(() => partySound('lead'), 1000);
    } else partySound('wrong');
  }
  if (view.phase === 'over' && prev.phase !== 'over') partySound('fanfare');
}
