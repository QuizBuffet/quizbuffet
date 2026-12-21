// Knew it / Didn't know on a flipped card: reschedules it in the cert's deck (scheduleCard.js),
// counts it for the session, adds the game-layer points (Knew it: cardPoints x comboMult, then the
// combo grows; Didn't know: the combo resets), and shows the next card or, after the last, the
// round-done screen (which sends flashcard_session_end and keeps a new best round score). The
// points never touch the schedule, practice progress or review flags.
import { getFlashDeck } from '../../../storage/getFlashDeck.js';
import { saveFlashCard } from '../../../storage/saveFlashCard.js';
import { getFlashBest } from '../../../storage/getFlashBest.js';
import { saveFlashBest } from '../../../storage/saveFlashBest.js';
import { flashDay } from './flashDay.js';
import { flashKey } from './flashKey.js';
import { scheduleCard } from './scheduleCard.js';
import { saveFlashSession } from './saveFlashSession.js';
import { sendFlashEnd } from './sendFlashEnd.js';
import { cardPoints } from './cardPoints.js';
import { comboMult } from './comboMult.js';

export function gradeCard(ctx, q, knew) {
  const { s } = ctx;
  const key = flashKey(q);
  saveFlashCard(ctx.cert, key, scheduleCard(getFlashDeck(ctx.cert)[key], knew, flashDay()));
  s.reviewed += 1;
  if (knew) {
    s.knew += 1;
    s.gain = cardPoints(q) * comboMult(s.combo);
    s.score = (s.score || 0) + s.gain;
    s.combo = (s.combo || 0) + 1;
  } else {
    s.gain = 0;
    s.combo = 0;
  }
  s.i += 1;
  s.flipped = false;
  if (s.i >= s.keys.length) {
    s.status = 'done';
    s.best = getFlashBest(s.scope);
    s.newBest = s.score > s.best;
    if (s.newBest) saveFlashBest(s.scope, s.score);
  }
  saveFlashSession(s);
  if (s.status === 'done') sendFlashEnd(s);
  ctx.show();
  ctx.root.querySelector('.flc-card, .flc-main')?.focus({ preventScroll: true });
}
