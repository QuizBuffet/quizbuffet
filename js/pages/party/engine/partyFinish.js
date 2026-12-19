// Winner screen: finale survivors earn PARTY.STAND_BONUS, then the top score wins (ties share).
import { PARTY } from '../../../data/party.js';

export function partyFinish(state) {
  if (state.stand) {
    const alive = state.players.filter(p => !p.out);
    alive.forEach(p => { p.score += PARTY.STAND_BONUS; });
    state.standWinners = alive.map(p => p.id);
  }
  const top = Math.max(...state.players.map(p => p.score));
  state.winners = state.players.filter(p => p.score === top).map(p => p.id);
  state.cur = null;
  state.phase = 'over';
}
