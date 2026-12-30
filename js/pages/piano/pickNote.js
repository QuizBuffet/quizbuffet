// The next note of a round: half the time one of the notes the step adds (fresh), else any note
// of the step; never the same note twice in a row; with the staff it is drawn on.
import { staffOf } from './staffOf.js';

export function pickNote(step, prev, rand = Math.random) {
  const pool = rand() < 0.5 ? step.fresh : step.notes;
  let p = pool[Math.floor(rand() * pool.length)];
  for (let k = 0; p === prev && k < 20; k++) p = step.notes[Math.floor(rand() * step.notes.length)];
  return { p, staff: staffOf(p, step.clef, rand()) };
}
