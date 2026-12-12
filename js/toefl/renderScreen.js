// Shows the current screen of an active section: a bar with progress and the section clock, the
// item, and Back / Next. Reading and Writing allow Back; Listening and Speaking go forward only.
import { SECTION_NAMES } from './config.js';
import { buildScreens } from './buildScreens.js';
import { renderTask } from './renderTask.js';
import { countdown } from './countdown.js';
import { finishSection } from './finishSection.js';

export function renderScreen(ctx, name) {
  if ('speechSynthesis' in window) speechSynthesis.cancel();
  const st = ctx.state.sections[name];
  const screens = buildScreens(name, ctx.data[name]);
  if (Date.now() >= st.endsAt || st.idx >= screens.length) return finishSection(ctx, name);
  const scr = screens[st.idx];
  const items = screens.filter(s => !s.intro);
  const pos = items.indexOf(scr) + 1;
  const last = st.idx === screens.length - 1;
  const canBack = (name === 'reading' || name === 'writing') && st.idx > 0;
  ctx.root.innerHTML = `
    <div class="toefl-bar">
      <span>${SECTION_NAMES[name]}${pos ? ` · ${pos} of ${items.length}` : ''}</span>
      <span>Time left <span class="toefl-clock toefl-section-clock" role="timer"></span></span>
    </div>
    <div class="toefl-task"></div>
    <div class="toefl-nav">
      ${canBack ? '<button type="button" class="toefl-btn toefl-back">Back</button>' : ''}
      <button type="button" class="toefl-btn toefl-btn-main toefl-next">${last ? `Finish ${SECTION_NAMES[name]}` : 'Next'}</button>
    </div>`;
  renderTask(ctx, name, scr, ctx.root.querySelector('.toefl-task'));
  const go = step => { st.idx += step; ctx.save(); renderScreen(ctx, name); ctx.root.scrollIntoView({ block: 'start' }); };
  ctx.root.querySelector('.toefl-next').addEventListener('click', () => {
    if (last && !confirm(`Finish the ${SECTION_NAMES[name]} section? You cannot change these answers afterward.`)) return;
    go(1);
  });
  const back = ctx.root.querySelector('.toefl-back');
  if (back) back.addEventListener('click', () => go(-1));
  countdown(ctx.root.querySelector('.toefl-section-clock'), st.endsAt, () => finishSection(ctx, name));
}
