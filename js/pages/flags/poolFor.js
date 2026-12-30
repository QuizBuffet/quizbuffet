// The flag codes of a region ("all" for every flag).
import { WORLD_FLAGS } from '../../data/worldFlags.js';

export function poolFor(region) {
  return WORLD_FLAGS.filter(f => region === 'all' || f[1] === region).map(f => f[0]);
}
