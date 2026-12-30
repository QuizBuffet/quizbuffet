// The questions of one round: MAPS.ROUND different shapes of the mode, in a random order. Name it
// adds MAPS.CHOICES choices per question: the country and others from its own region, shuffled.
import { MAPS } from '../../data/maps.js';
import { askedIds } from './askedIds.js';

function take(list, n, rand) {
  const pool = [...list], out = [];
  while (out.length < n && pool.length) out.push(pool.splice(Math.floor(rand() * pool.length), 1)[0]);
  return out;
}

export function pickRound(mode, data, rand = Math.random) {
  const ids = take(askedIds(mode, data), MAPS.ROUND, rand);
  if (mode !== 'name') return ids.map(id => ({ id }));
  return ids.map(id => {
    const reg = data.world.countries[id].r;
    const others = take(askedIds(reg, data).filter(x => x !== id), MAPS.CHOICES - 1, rand);
    return { id, choices: take([id, ...others], MAPS.CHOICES, rand) };
  });
}
