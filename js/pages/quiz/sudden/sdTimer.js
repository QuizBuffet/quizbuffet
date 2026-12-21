// Optional per-question countdown for Sudden Death, drawn as the ring on the question card
// (#sdb-ring: the seconds left and an arc that empties). The deadline is stored on the run, so a
// reload does not reset the clock. Stops itself when the card leaves the page.
import { SD } from '../../../data/suddenDeath.js';

let interval = null;

export function stopSdTimer() {
  if (interval) clearInterval(interval);
  interval = null;
}

export function startSdTimer(deadline, onTimeUp) {
  stopSdTimer();
  const ring = document.getElementById('sdb-ring');
  const tick = () => {
    if (!ring || !ring.isConnected) { stopSdTimer(); return; }
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    ring.querySelector('.sdb-ring-n').textContent = String(left);
    ring.style.setProperty('--sdb-left', String(Math.min(1, left / SD.SECONDS)));
    ring.classList.toggle('is-low', left <= 5);
    if (left === 0) { stopSdTimer(); onTimeUp(); }
  };
  tick();
  if (deadline > Date.now()) interval = setInterval(tick, 250);
}
