// Rounds format: n questions drawn at random from the pool, easiest first, so the game warms
// up and ends on the spicy ones. Returns question keys (sdKey).
import { PARTY } from '../../../data/party.js';
import { sdKey } from '../../quiz/sudden/sdKey.js';

const tier = q => { const i = PARTY.TIERS.indexOf(q.difficulty); return i < 0 ? 1 : i; };

export function partyPlan(pool, n) {
  const bag = [...pool];
  for (let i = bag.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [bag[i], bag[j]] = [bag[j], bag[i]];
  }
  return bag.slice(0, n).sort((a, b) => tier(a) - tier(b)).map(sdKey);
}
