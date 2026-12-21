// Draws whichever screen the round is on (intro, a term, round done), the game bar status
// (scrInfo.js; digits of the score that changed since the last draw flip) and the clock.
import { renderScrIntro } from './renderScrIntro.js';
import { renderScrWord } from './renderScrWord.js';
import { renderScrDone } from './renderScrDone.js';
import { scrInfo } from './scrInfo.js';
import { tickScrClock } from './tickScrClock.js';
import { startScrTerm } from './startScrTerm.js';

export function showScr(ctx) {
  const { s } = ctx;
  ctx.key = null;
  if (s.status === 'play' && !s.keys.every(k => ctx.byKey[k])) s.status = 'intro';
  if (s.status === 'play' && !s.cur) startScrTerm(ctx);
  ctx.gsMain?.classList.toggle('scr-at-play', s.status === 'play');
  if (s.status === 'play') renderScrWord(ctx);
  else if (s.status === 'done') renderScrDone(ctx);
  else renderScrIntro(ctx);
  ctx.infoEl.innerHTML = scrInfo(s, ctx.name, ctx.prevScore ?? s.score);
  ctx.prevScore = s.score;
  tickScrClock(ctx);
}
