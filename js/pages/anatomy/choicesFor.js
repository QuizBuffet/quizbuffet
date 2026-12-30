// Name it: the asked part plus three other parts of the same drawing, in a random order.
import { ANATOMY } from '../../data/anatomy.js';
import { shuffle } from './shuffle.js';

export function choicesFor(plate, part) {
  const others = shuffle(Object.keys(plate.spots).filter(id => id !== part)).slice(0, ANATOMY.CHOICES - 1);
  return shuffle([part, ...others]);
}
