// The difficulty tier the streak has reached (0 easy to 3 hard, SD.TIER_AT) and its id.
import { SD } from '../../../data/suddenDeath.js';

export const SDB_TIERS = ['easy', 'medium', 'medium-hard', 'hard'];

export function sdbTier(streak) {
  return SD.TIER_AT.filter(n => streak >= n).length;
}
