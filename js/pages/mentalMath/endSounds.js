// The sounds of a score screen opening, in order: time up (1-minute challenge only), the finish
// tune, one note per star earned (endless Start rounds have stars), then the badge sound when a
// badge was earned. Timed with timers; each is silent if the player left the screen meanwhile.
import { mmSound } from './mmSound.js';

export function endSounds(ctx, { timeup = false, stars = 0, badge = false } = {}) {
  const res = ctx.result;
  const still = () => ctx.result === res && (ctx.view === 'card' || ctx.view === 'done');
  let at = 0;
  if (timeup) { mmSound('timeup'); at += 750; }
  setTimeout(() => { if (still()) mmSound('finish'); }, at);
  at += 1100;
  for (let k = 1; k <= stars; k += 1) { const n = k; setTimeout(() => { if (still()) mmSound('star', n); }, at); at += 260; }
  if (badge) setTimeout(() => { if (still()) mmSound('badge'); }, at + 150);
}
