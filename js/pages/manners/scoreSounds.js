// The score card opening: the finish tune, then one note per level of the score's title (bandOf);
// silent if the card was left meanwhile.
import { mmSound } from '../mentalMath/mmSound.js';
import { bandOf } from './bandOf.js';

export function scoreSounds(ctx) {
  const res = ctx.result;
  mmSound('finish');
  for (let n = 1; n <= bandOf(res.score, res.total); n += 1) setTimeout(() => { if (ctx.view === 'done' && ctx.result === res) mmSound('star', n); }, 840 + n * 260);
}
