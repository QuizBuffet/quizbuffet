// The time limit clock in the top bar (#question-timer): minutes and seconds left, updated every
// second; when it reaches zero the run ends (finishClass) and the result is drawn.
import { finishClass } from './finishClass.js';
import { t } from '../../i18n/t.js';

let timer = 0;

export function classClock(ctx) {
  clearInterval(timer);
  timer = 0;
  const el = document.getElementById('question-timer');
  const run = ctx.run;
  if (!el) return;
  if (!run?.deadline || run.done) { el.textContent = ''; return; }
  const tick = () => {
    const left = run.deadline - Date.now();
    if (!document.body.contains(el)) { clearInterval(timer); return; }
    if (left <= 0) { clearInterval(timer); finishClass(ctx); ctx.show(); return; }
    const s = Math.ceil(left / 1000);
    el.textContent = t('teach.timeLeft', { time: `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}` });
  };
  tick();
  timer = setInterval(tick, 1000);
}
