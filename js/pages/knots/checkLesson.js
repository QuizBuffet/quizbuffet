// The end of a lesson's steps: one "which knot for this job" question about this knot.
import { KN } from '../../data/knots.js';
import { makeQuestion } from './makeQuestion.js';
import { stopPlay } from './stopPlay.js';
import { renderKn } from './renderKn.js';

export function checkLesson(ctx) {
  stopPlay(ctx);
  const job = KN.JOBS.find(j => j.knot === ctx.lesson.id);
  ctx.lesson.q = makeQuestion('job', job.id);
  ctx.view = 'check';
  renderKn(ctx);
}
