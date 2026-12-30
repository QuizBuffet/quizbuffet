// The plate with this id, or the first one.
import { ANATOMY } from '../../data/anatomy.js';

export function plateOf(id) {
  return ANATOMY.PLATES.find(p => p.id === id) || ANATOMY.PLATES[0];
}
