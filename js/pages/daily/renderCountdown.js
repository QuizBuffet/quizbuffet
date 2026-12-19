// "Next challenge in 5:12:33", ticking each second in #question-timer (aria-hidden, so screen
// readers are not told every second; the rules say 00:00 UTC). When the UTC date changes it
// calls onNew, which opens the new daily. Stops once its element leaves the page.
import { msToNextDay } from './msToNextDay.js';
import { utcDay } from './utcDay.js';
import { t } from '../../i18n/t.js';

const pad = n => String(n).padStart(2, '0');
let seq = 0;

export function renderCountdown(onNew) {
  const el = document.getElementById('question-timer');
  const mark = String(++seq);
  const day = utcDay();
  el.dataset.dl = mark;
  const tick = () => {
    if (!el.isConnected || el.dataset.dl !== mark) { clearInterval(id); return; }
    if (utcDay() !== day) { clearInterval(id); onNew(); return; }
    const s = Math.ceil(msToNextDay() / 1000);
    el.textContent = t('daily.next', { time: `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}` });
  };
  const id = setInterval(tick, 1000);
  tick();
}
