// How many shapes a mode asks about: the 50 states, a region's countries, or all 195 for Name it.
import { MAPS } from '../../data/maps.js';

export function modeTotal(mode) {
  return mode === 'us' ? MAPS.STATES : mode === 'name' ? MAPS.COUNTRIES : MAPS.PER_REGION[mode];
}
