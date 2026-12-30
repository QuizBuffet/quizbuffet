// The highest level a challenge round can reach: 6 on an endless Start round (levels 5 and 6 add
// negative numbers), 4 in the 1-minute challenge. answerChallenge and the level bar use it.
import { MM } from '../../data/mentalMath.js';

export function topLevel(run) {
  return run.endless ? MM.POINTS.length : 4;
}
