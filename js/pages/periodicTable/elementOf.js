// The element with atomic number z, from js/data/elements.js.
import { ELEMENTS } from '../../data/elements.js';

export function elementOf(z) {
  return ELEMENTS[z - 1];
}
