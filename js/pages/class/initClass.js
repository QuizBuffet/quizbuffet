// /class/ (noindex SPA route shell, see "Teacher links" in CLAUDE.md): a student opens a teacher's
// link and takes that exact quiz, same questions in the same order as the rest of the class,
// in the full-screen game frame. Nothing is sent online: the result is a code the student sends
// the teacher, who adds the class up on /teachers/. Never writes practice progress.
import { setMeta } from '../../components/meta/setMeta.js';
import { openGameScreen } from '../../components/gameScreen/openGameScreen.js';
import { initKeyboard } from '../quiz/initKeyboard.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { parseClassLink } from './parseClassLink.js';
import { classQuizHash } from './classQuizHash.js';
import { quizIdText } from './quizIdText.js';
import { loadClassQuestions } from './loadClassQuestions.js';
import { getClassRun } from './getClassRun.js';
import { showClass } from './showClass.js';
import { classScope } from './classScope.js';
import { classCss } from './classCss.js';
import { t } from '../../i18n/t.js';

let keys = false;

export async function init() {
  setMeta(t('teach.classMetaTitle'), t('teach.classMetaDesc'), { noindex: true });
  const spec = parseClassLink(location.search);
  const hash = classQuizHash(spec);
  const ctx = { spec, hash, id: quizIdText(hash), title: spec.title || t('teach.untitled') };
  const main = document.querySelector('#app main');
  main.innerHTML = `<div id="quiz-meta" class="quiz-meta" role="status" aria-live="polite"></div>
    <div id="question" aria-live="polite" aria-atomic="true"></div>
    <div id="question-timer" class="question-timer"></div>
    <div id="answers" role="group" aria-label="${t('shell.answerChoices')}"></div>
    <div id="explanation" aria-live="polite"></div>`;
  classCss();
  const gs = openGameScreen(main, {
    title: ctx.title,
    backLink: spec.tests[0] ? `/${spec.tests[0]}/` : '/teachers/',
    stepOf: () => document.getElementById('question')?.firstElementChild || null,
    shrink: '#question .question-text',
  });
  gs.info.append(document.getElementById('quiz-meta'), document.getElementById('question-timer'));
  if (!keys) { keys = true; initKeyboard(); }

  const q = document.getElementById('question');
  q.innerHTML = `<p class="cls-line">${t('teach.loading')}</p>`;
  const { qs, certs } = spec.items.length ? await loadClassQuestions(spec) : { qs: [], certs: [] };
  if (!q.isConnected) return;
  if (!qs.length) {
    q.innerHTML = `<div class="cls-intro"><h1 class="cls-h">${t('teach.badLinkTitle')}</h1>
      <p class="cls-line">${t('teach.badLink')}</p><ul class="cls-links"><li><a href="/teachers/">${t('teach.badLinkMake')}</a></li></ul></div>`;
    return;
  }
  Object.assign(ctx, { qs, certs, run: getClassRun(ctx.id) });
  ctx.show = () => showClass(ctx);
  // Once per quiz per tab: a reload or Back into the same link is not a new open.
  let seen = false;
  try { seen = sessionStorage.getItem(`qbs_class_${ctx.id}`) === '1'; sessionStorage.setItem(`qbs_class_${ctx.id}`, '1'); } catch (_) {}
  if (!seen) trackEvent('teacher_link_opened', { cert: classScope(ctx), n: qs.length });
  ctx.show();
}
