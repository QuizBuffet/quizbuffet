// Full-screen play for the Daily Challenge in the shared game frame
// (components/gameScreen/openGameScreen.js), dressed as the Daily Buffet: a green table with the
// sheet on it, and a top bar with "QuizBuffet / Daily Challenge · <test>", #quiz-meta ("Question
// n of 10") and Exit (phones: a round Exit, the daily's name and the question count). On
// /<cert>/mix/?mode=daily it stays open on every page; on /daily/ only during the questions.
// Exit, Escape and Back leave the same way: on the quiz URL to the page it was started from
// (else the test page); on /daily/ the frame closes and the front page shows Continue (the run
// is saved either way). dailyFrame(ctx, false) closes it from code (no confirm) and puts the
// play area back.
import { openGameScreen } from '../../components/gameScreen/openGameScreen.js';
import { dbfEsc } from './dbfEsc.js';
import { t } from '../../i18n/t.js';

let gs = null;

function playArea(page) {
  return page === 'quiz' ? document.querySelector('#app main') : document.getElementById('dl-play');
}

export function dailyFrame(ctx, on) {
  if (gs && !gs.el.isConnected) gs = null;
  if (!on) { gs?.dismiss(); return; }
  if (gs) return;
  const el = playArea(ctx.page);
  const meta = document.getElementById('quiz-meta');
  const metaNext = meta.nextSibling;
  let paused = false;
  const handle = openGameScreen(el, {
    backLink: ctx.page === 'quiz' ? `/${ctx.scope}/` : null,
    onExit: () => { paused = ctx.page !== 'quiz'; },
    onClose: () => {
      if (gs === cur) gs = null;
      el.classList.remove('dbf-table');
      el.append(...handle.box.childNodes);
      handle.bar.remove();
      handle.body.remove();
      el.insertBefore(meta, metaNext && metaNext.parentNode === el ? metaNext : el.firstChild);
      // /daily/: show the chips and the screen that replaces the game (after Back restores scroll).
      if (ctx.page !== 'quiz' && el.isConnected) requestAnimationFrame(() => el.parentElement.scrollIntoView({ block: 'start' }));
      if (!paused) return;
      ctx.paused = true;
      ctx.show(ctx);
    },
    stepOf: () => document.getElementById('dbf')?.firstElementChild || null,
    shrink: '',
  });
  const cur = { el, dismiss: handle.dismiss };
  gs = cur;
  el.classList.add('dbf-table');
  handle.box.classList.add('dbf-box');
  const test = dbfEsc(ctx.cert ? ctx.cert.name : t('daily.mixName'));
  handle.info.innerHTML = `<span class="dbf-brand"><span class="dbf-logo" translate="no">QuizBuffet</span><span class="dbf-slash" aria-hidden="true">/</span><span class="dbf-bname">${t('daily.h1')} · ${test}</span></span>
    <span class="dbf-mt">${dbfEsc(ctx.name)}</span>`;
  handle.info.append(meta);
}
