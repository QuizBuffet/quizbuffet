// Shows how fast the typing is going right now: the heat level on the typing box (a glow that
// grows with levels 1 to 3), a badge that names the level in words, the streak of right keys in
// a row once it is worth showing, a flash of the box at every TYPING.STREAK_STEP of the streak,
// and from level 2 a spark off the cursor every few keys. Called after each key and on a timer,
// so the heat cools when the keys stop.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { TYPING } from '../../data/typing.js';
import { heatOf } from './heatOf.js';
import { sparkAt } from './sparkAt.js';
import { TYP_FLAME } from './typIcons.js';

export function paintHeat(ctx, root, typed = false) {
  const run = ctx.run;
  const box = root.querySelector('#typ-box');
  if (!run || !box) return;
  const heat = heatOf(run, performance.now());
  if (heat !== run.heat) {
    run.heat = heat;
    box.dataset.heat = heat;
    const badge = root.querySelector('#typ-heat');
    badge.innerHTML = heat ? `${TYP_FLAME}${t(`typ.heat${heat}`)}` : '';
    badge.dataset.heat = heat;
  }
  const streak = run.streak >= TYPING.STREAK_SHOW ? run.streak : 0;
  if (streak !== run.shownStreak) {
    run.shownStreak = streak;
    root.querySelector('#typ-streak').textContent = streak ? t('typ.streak', { n: fmtNum(streak) }) : '';
  }
  if (!typed) return;
  if (run.streak && run.streak % TYPING.STREAK_STEP === 0 && run.flashed !== run.streak) {
    run.flashed = run.streak;
    box.classList.remove('typ-flash');
    box.offsetWidth; // restart the one-shot animation
    box.classList.add('typ-flash');
  }
  const cur = root.querySelector('.typ-cur');
  if (heat >= 2 && cur && !run.miss && run.pos % (heat === 3 ? 2 : 4) === 0) sparkAt(root, cur, heat);
}
