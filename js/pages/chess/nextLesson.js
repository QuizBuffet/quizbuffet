// The index (in CHESS.LESSONS) of the lesson Start opens: the first one not solved yet, or the
// first lesson again once all are solved.
import { CHESS } from '../../data/chess.js';

export function nextLesson(store) {
  const i = CHESS.LESSONS.findIndex(l => !store.solved[l.id]);
  return i < 0 ? 0 : i;
}
