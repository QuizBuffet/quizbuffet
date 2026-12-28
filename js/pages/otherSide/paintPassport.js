// Fills the hub's passport from stampedGames(): stamped circles get the subject colour, the hidden
// text says stamped, and the big number counts them. The build draws every circle empty (0), so
// a visitor with no stamps sees no change.
import { stampedGames } from './stampedGames.js';

export function paintPassport(box) {
  const done = stampedGames();
  let n = 0;
  for (const li of box.querySelectorAll('.os-stamps > li')) {
    const on = done.has(li.dataset.game);
    li.classList.toggle('os-stamped', on);
    li.querySelector('.os-sr').textContent = on ? li.dataset.on : li.dataset.off;
    if (on) n++;
  }
  box.querySelector('.os-pass-n').textContent = String(n);
}
