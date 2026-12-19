// Draws whichever screen the deck session is on (intro, a card, round done), then fits it.
import { renderFlashIntro } from './renderFlashIntro.js';
import { renderFlashCard } from './renderFlashCard.js';
import { renderFlashDone } from './renderFlashDone.js';
import { fitFlash } from './fitFlash.js';

export function showFlash(ctx) {
  const { s } = ctx;
  ctx.key = null;
  if (s.status === 'play' && !ctx.byKey[s.keys[s.i]]) s.status = 'done';
  if (s.status === 'play') renderFlashCard(ctx);
  else if (s.status === 'done') renderFlashDone(ctx);
  else renderFlashIntro(ctx);
  fitFlash(ctx.gs);
}
