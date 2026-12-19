// Knew it / Didn't know on a flipped card: reschedules it in the cert's deck (scheduleCard.js),
// counts it for the session, and shows the next card or, after the last, the round-done screen
// (which sends flashcard_session_end). Never touches practice progress or review flags.
import { getFlashDeck } from '../../../storage/getFlashDeck.js';
import { saveFlashCard } from '../../../storage/saveFlashCard.js';
import { flashDay } from './flashDay.js';
import { flashKey } from './flashKey.js';
import { scheduleCard } from './scheduleCard.js';
import { saveFlashSession } from './saveFlashSession.js';
import { sendFlashEnd } from './sendFlashEnd.js';

export function gradeCard(ctx, q, knew) {
  const { s } = ctx;
  const key = flashKey(q);
  saveFlashCard(ctx.cert, key, scheduleCard(getFlashDeck(ctx.cert)[key], knew, flashDay()));
  s.reviewed += 1;
  if (knew) s.knew += 1;
  s.i += 1;
  s.flipped = false;
  if (s.i >= s.keys.length) s.status = 'done';
  saveFlashSession(s);
  if (s.status === 'done') sendFlashEnd(s);
  ctx.show();
  ctx.root.querySelector('.flc-card, .flc-main')?.focus({ preventScroll: true });
}
