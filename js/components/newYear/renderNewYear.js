// Seasonal home banner: wishes visitors a happy New Year with a live countdown.
// Shows Dec 1 through Jan 7 every year and removes itself otherwise, so it needs no upkeep.
import { newYearHtml } from './newYearHtml.js';
import { tickNewYear } from './tickNewYear.js';
import { inHolidaySeason } from './inHolidaySeason.js';
import { startSnowDrift } from './startSnowDrift.js';

let timer = null;

export function renderNewYear() {
  const el = document.getElementById('new-year');
  if (!el) return;
  const now = new Date();
  if (!inHolidaySeason(now)) { el.remove(); return; }

  if (!el.querySelector('.ny-title')) {
    const year = now.getMonth() === 11 ? now.getFullYear() + 1 : now.getFullYear();
    el.className = 'ny';
    el.setAttribute('aria-label', 'Happy New Year');
    el.innerHTML = newYearHtml(year);
  }
  el.hidden = false;
  startSnowDrift(el);

  clearInterval(timer);
  if (!tickNewYear(el)) return;
  timer = setInterval(() => {
    if (!el.isConnected || !tickNewYear(el)) clearInterval(timer);
  }, 1000);
}
