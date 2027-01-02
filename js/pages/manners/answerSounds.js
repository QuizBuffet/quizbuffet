// The sounds of an answer, with the stamp landing on the card: a soft thud, then the right or the
// (gentle) wrong notes; every fifth right answer in a row of this sitting gets the brighter tune.
// Same sounds and on/off setting as Mental math (mmSound.js, qb_sound).
import { mmSound } from '../mentalMath/mmSound.js';

export function answerSounds(run) {
  let row = 0;
  for (let k = run.i; k >= run.from && run.got[k] === run.items[k].a; k -= 1) row += 1;
  mmSound('stamp');
  setTimeout(() => mmSound(row === 0 ? 'wrong' : row % 5 === 0 ? 'combo' : 'correct'), 140);
}
