// Starts a new round of SCRAMBLE.ROUND terms, the first one scrambled and on screen. Concepts
// come first (their clue is a real definition); acronyms, whose clue is the spelled-out name
// and so gives the letters away, only fill a round when the test has too few concepts.
import { SCRAMBLE } from '../../../data/scramble.js';
import { newScrRun } from './newScrRun.js';
import { startScrTerm } from './startScrTerm.js';
import { saveScrRun } from './saveScrRun.js';

export function startScrRound(ctx) {
  const shuffle = arr => {
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  };
  const pick = kind => shuffle(ctx.terms.filter(x => x.kind === kind).map(x => x.a));
  const keys = shuffle([...pick('c'), ...pick('a')].slice(0, SCRAMBLE.ROUND));
  ctx.s = { ...newScrRun(ctx.s.scope), status: 'play', keys };
  startScrTerm(ctx);
  saveScrRun(ctx.s);
  ctx.show();
}
