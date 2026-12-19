// Full-screen play for the Daily Challenge: while a question or its explanation is on screen, the
// play area sits in the shared game frame (components/gameScreen/openGameScreen.js) with the name
// and #quiz-meta in its top bar; the rules and result screens are not framed. Exit, Escape and
// Back leave the same way: on /<cert>/mix/?mode=daily to the page it was started from (else the
// test page); on /daily/ the frame closes and the paused screen shows Continue (the run is saved
// either way). dailyFrame(ctx, false) closes it from code (no confirm) and puts the play area back.
import { openGameScreen } from '../../components/gameScreen/openGameScreen.js';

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
    title: ctx.name,
    backLink: ctx.page === 'quiz' ? `/${ctx.scope}/` : null,
    onExit: () => { paused = ctx.page !== 'quiz'; },
    onClose: () => {
      if (gs === cur) gs = null;
      el.classList.remove('dl-game');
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
    stepOf: () => document.getElementById('question')?.firstElementChild || null,
    shrink: '#question .question-text',
  });
  const cur = { el, dismiss: handle.dismiss };
  gs = cur;
  el.classList.add('dl-game');
  handle.info.append(meta);
}
