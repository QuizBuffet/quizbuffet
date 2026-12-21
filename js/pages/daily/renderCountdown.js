// Ticks every countdown on the sheet each second: [data-clock="time"] shows "5:12:33",
// [data-clock="line"] "Next edition goes to press in 5:12:33." (both aria-hidden; the sheet
// says 00:00 UTC in words). When the UTC date changes it calls onNew, which opens the new daily.
// One clock at a time: a new call replaces the old one, and it stops by itself once no clock is
// left on the page (a question screen has none).
import { msToNextDay } from './msToNextDay.js';
import { utcDay } from './utcDay.js';
import { t } from '../../i18n/t.js';

const pad = n => String(n).padStart(2, '0');
let id = 0;

export function renderCountdown(onNew) {
  clearInterval(id);
  const day = utcDay();
  const tick = () => {
    const els = document.querySelectorAll('#dbf [data-clock]');
    if (!els.length) { clearInterval(id); return; }
    if (utcDay() !== day) { clearInterval(id); onNew(); return; }
    const s = Math.ceil(msToNextDay() / 1000);
    const time = `${Math.floor(s / 3600)}:${pad(Math.floor(s / 60) % 60)}:${pad(s % 60)}`;
    els.forEach(el => { el.textContent = el.dataset.clock === 'line' ? t('daily.nextIn', { time }) : time; });
  };
  id = setInterval(tick, 1000);
  tick();
}
