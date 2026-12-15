// New Year countdown slide of the home banner: keeps the clock ticking and starts the snow.
// The slide's season is set in js/data/homeSlides.js; out of season it stays hidden and this
// does nothing.
import { tickNewYear } from './tickNewYear.js';
import { startSnowDrift } from './startSnowDrift.js';

let timer = null;

export function renderNewYear() {
  clearInterval(timer);
  const el = document.querySelector('#home-banner .ny');
  if (!el || el.hidden) return;
  startSnowDrift(el);
  if (!tickNewYear(el)) return;
  timer = setInterval(() => {
    if (!el.isConnected || !tickNewYear(el)) clearInterval(timer);
  }, 1000);
}
