// Full-screen play: while a question or its explanation is on screen, the block holding the
// quiz elements fills the viewport (fixed, 100dvh, its own scroll; the page behind does not
// scroll) with a top bar and Exit (Escape too). Self-contained so it can move into a shared
// game-screen component later. Exit: back to the test page on /<cert>/mix/?mode=daily, or a
// paused screen on /daily/ (the run is saved either way).
import { t } from '../../i18n/t.js';

let onKey = null;
// Browser Back out of the SPA quiz route must never leave the page scroll-locked.
addEventListener('popstate', () => document.documentElement.classList.remove('dl-lock'));

export function dailyFrame(ctx, on) {
  const box = document.getElementById('quiz-meta').parentElement;
  box.querySelector('.dl-bar')?.remove();
  box.classList.toggle('dl-full', on);
  document.documentElement.classList.toggle('dl-lock', on);
  if (onKey) { document.removeEventListener('keydown', onKey); onKey = null; }
  if (!on) return;
  const exit = ctx.page === 'quiz'
    ? `<a class="dl-exit" href="/${ctx.scope}/">${t('daily.exit')}</a>`
    : `<button type="button" class="dl-exit">${t('daily.exit')}</button>`;
  box.insertAdjacentHTML('afterbegin', `<div class="dl-bar"><span class="dl-bar-name">${ctx.name}</span>${exit}</div>`);
  const btn = box.querySelector('.dl-exit');
  btn.addEventListener('click', () => {
    if (ctx.page === 'quiz') { dailyFrame(ctx, false); return; }
    ctx.paused = true;
    ctx.show(ctx);
  });
  onKey = e => { if (e.key === 'Escape') btn.click(); };
  document.addEventListener('keydown', onKey);
  box.scrollTop = 0;
}
