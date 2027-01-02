// Opens a lesson the right way for this player: step by step the first time, on their own after.
import { CHESS } from '../../data/chess.js';
import { startLesson } from './startLesson.js';

export function openLesson(ctx, li) {
  const id = CHESS.LESSONS[li].id;
  startLesson(ctx, li, !ctx.store.taught?.[id] && !ctx.store.solved[id]);
}
