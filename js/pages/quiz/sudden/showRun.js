// Draws whichever screen the run is on: rules, question, heart-saved explanation, game over.
import { renderSdIntro } from './renderSdIntro.js';
import { renderSdQuestion } from './renderSdQuestion.js';
import { renderSdMiss } from './renderSdMiss.js';
import { renderSdOver } from './renderSdOver.js';

export function showRun(ctx, note = '') {
  const { run } = ctx;
  if (run.status === 'intro') renderSdIntro(ctx);
  else if (run.status === 'over') renderSdOver(ctx);
  else if (run.pending) renderSdMiss(ctx, note);
  else renderSdQuestion(ctx, note);
}
