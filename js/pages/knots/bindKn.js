// The one set of listeners for #kn-app: buttons (data-act), answers (data-pick), and keys:
// Escape leaves a lesson or quiz, arrows move through a lesson's steps, 1 to 4 answer.
import { nextKnot } from './nextKnot.js';
import { startLesson } from './startLesson.js';
import { startQuiz } from './startQuiz.js';
import { stepKn } from './stepKn.js';
import { playSteps } from './playSteps.js';
import { checkLesson } from './checkLesson.js';
import { answerKn } from './answerKn.js';
import { finishQuiz } from './finishQuiz.js';
import { goHome } from './goHome.js';
import { renderKn } from './renderKn.js';

function act(ctx, b) {
  const a = b.dataset.act;
  if (a === 'start' || a === 'lesson-next') { const id = nextKnot(ctx.store); id ? startLesson(ctx, id) : startQuiz(ctx); }
  else if (a === 'lesson') startLesson(ctx, b.dataset.knot);
  else if (a === 'quiz') startQuiz(ctx);
  else if (a === 'prev') stepKn(ctx, -1);
  else if (a === 'next') stepKn(ctx, 1);
  else if (a === 'play') playSteps(ctx);
  else if (a === 'check') checkLesson(ctx);
  else if (a === 'qnext') { ctx.quiz.i++; renderKn(ctx); }
  else if (a === 'score') finishQuiz(ctx);
  else if (a === 'home') goHome(ctx);
}

export function bindKn(ctx) {
  const root = ctx.root;
  root.addEventListener('click', e => {
    const p = e.target.closest('[data-pick]');
    if (p && root.contains(p)) { answerKn(ctx, Number(p.dataset.pick)); return; }
    const b = e.target.closest('[data-act]');
    if (b && root.contains(b) && !b.disabled) act(ctx, b);
  });
  document.addEventListener('keydown', e => {
    if (ctx.view === 'home' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (e.target.closest?.('.rq')) return;
    if (e.key === 'Escape') { e.preventDefault(); goHome(ctx); return; }
    if (ctx.view === 'lesson' && (e.key === 'ArrowLeft' || e.key === 'ArrowRight')) { e.preventDefault(); stepKn(ctx, e.key === 'ArrowLeft' ? -1 : 1); return; }
    const n = Number(e.key);
    const picks = root.querySelectorAll('[data-pick]');
    if (picks.length && n >= 1 && n <= picks.length) { e.preventDefault(); picks[n - 1].click(); }
  });
}
