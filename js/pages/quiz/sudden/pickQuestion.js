// Next question for the run: unseen, at the difficulty the streak has reached (easy first,
// hard from SD.TIER_AT[2]), falling back to the nearest tier that still has questions. When
// every question has been seen the pool starts over, so a long run never runs dry.
import { SD } from '../../../data/suddenDeath.js';
import { sdKey } from './sdKey.js';

const TIERS = ['easy', 'medium', 'medium-hard', 'hard'];
const tierOf = q => { const i = TIERS.indexOf(q.difficulty); return i < 0 ? 1 : i; };

export function pickQuestion(pool, run) {
  const seen = new Set(run.seen);
  let fresh = pool.filter(q => !seen.has(sdKey(q)));
  if (!fresh.length) {
    const last = run.seen[run.seen.length - 1];
    run.seen = [];
    fresh = pool.length > 1 ? pool.filter(q => sdKey(q) !== last) : pool;
  }
  const want = SD.TIER_AT.filter(n => run.streak >= n).length;
  for (const d of [0, -1, 1, -2, 2, -3, 3]) {
    const list = fresh.filter(q => tierOf(q) === want + d);
    if (list.length) return list[Math.floor(Math.random() * list.length)];
  }
  return fresh[0];
}
