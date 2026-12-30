// Draws the current view into #kn-app (home, a lesson step, the lesson's check question, a quiz
// question, the quiz result). Everything but home plays full screen with a round X; focus goes to
// the button the player needs next.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';
import { homeHtml } from './homeHtml.js';
import { lessonHtml } from './lessonHtml.js';
import { questionHtml } from './questionHtml.js';
import { resultHtml } from './resultHtml.js';
import { knotName } from './knotName.js';
import { nextKnot } from './nextKnot.js';
import { keepKn } from './keepKn.js';

const btn = (act, key, vars, gold) => `<button type="button" class="mm-btn${gold ? ' mm-btn-gold kn-next' : ''}" data-act="${act}">${esc(t(key, vars))}</button>`;

function checkFoot(ctx) {
  const next = nextKnot(ctx.store);
  return (next ? btn('lesson-next', 'kn.nextLesson', { name: knotName(next) }, true) : btn('quiz', 'kn.takeQuiz', {}, true)) + btn('home', 'kn.allKnots');
}

export function renderKn(ctx, focus = true) {
  const v = ctx.view;
  const motion = matchMedia('(prefers-reduced-motion: no-preference)').matches;
  let html;
  if (v === 'lesson') html = lessonHtml(ctx.lesson, !!ctx.timer, motion);
  else if (v === 'check') html = questionHtml(ctx.lesson.q, t('kn.checkTop', { name: knotName(ctx.lesson.id) }), checkFoot(ctx));
  else if (v === 'quiz') {
    const z = ctx.quiz, last = z.i === z.qs.length - 1;
    html = questionHtml(z.qs[z.i], t('kn.qOf', { i: z.i + 1, n: z.qs.length }), btn(last ? 'score' : 'qnext', last ? 'kn.seeScore' : 'kn.nextQ', {}, true));
  } else if (v === 'result') html = resultHtml(ctx.result);
  else html = homeHtml(ctx.store, true);
  const full = v !== 'home';
  ctx.root.innerHTML = full ? `<button type="button" class="mm-x kn-x" data-act="home" aria-label="${esc(t('kn.quit'))}"><span aria-hidden="true">&#10005;</span></button>${html}` : html;
  ctx.root.dataset.view = v;
  ctx.root.classList.toggle('kn-full', full);
  document.documentElement.classList.toggle('kn-lock', full);
  keepKn(ctx);
  if (!focus) return;
  if (full) ctx.root.scrollTop = 0;
  const target = ctx.root.querySelector('.kn-ch:not([disabled])') || ctx.root.querySelector('.kn-next');
  if (full) target?.focus({ preventScroll: true });
}
