// Draws whichever screen the round is on (intro, a term, round done) and the game bar status.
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
  if (s.status === 'play') renderScrWord(ctx);
  else if (s.status === 'done') renderScrDone(ctx);
  else renderScrIntro(ctx);
  ctx.infoEl.innerHTML = scrInfo(s);
  tickScrClock(ctx);
}
