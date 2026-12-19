// One test's daily: every question of the test in a fixed order (domain order, then file order),
// shuffled with the date as the seed, first DAILY.SIZE taken.
import { DAILY } from '../../data/daily.js';
import { loadDailyDomain } from './loadDailyDomain.js';
import { seededRandom } from './seededRandom.js';
import { seededShuffle } from './seededShuffle.js';

export async function pickTestSet(cert, day) {
  const all = (await Promise.all(cert.domains.map(d => loadDailyDomain(cert, d, false)))).flat();
  return seededShuffle(all, seededRandom(`qb-daily|${day}|${cert.slug}`)).slice(0, DAILY.SIZE);
}
