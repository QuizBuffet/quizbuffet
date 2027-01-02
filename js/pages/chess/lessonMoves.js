// How many moves a lesson is measured against: the moves to find, the fewest with best play, or
// the moves to hold.
import { CHESS } from '../../data/chess.js';

export function lessonMoves(l) {
  return l.kind === 'find' ? l.learn.split(' ').length : l.best || CHESS.HOLD;
}
