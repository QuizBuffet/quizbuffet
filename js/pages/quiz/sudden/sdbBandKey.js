// The run-over headline for a streak, by band: none, below medium, below medium-hard, below
// hard (SD.TIER_AT), and hard or more.
import { SD } from '../../../data/suddenDeath.js';

export function sdbBandKey(streak) {
  if (!streak) return 'sd.band0';
  return `sd.band${1 + SD.TIER_AT.filter(n => streak >= n).length}`;
}
