// Ticks the countdown ("3, 2, 1") or the question clock ("0:14") on the current screen from a
// deadline on this phone's own clock (the host sends time left, not a time of day).
import { partySound } from './partySound.js';
import { reducedMotion } from '../../../utils/reducedMotion.js';

let timer = null;

export function partyClock(root, endsIn) {
  if (timer) clearInterval(timer);
  timer = null;
  const el = root.querySelector('.party-clock');
  if (!el || !endsIn) { if (el && el.dataset.style === 'clock') el.textContent = ''; return; }
  const end = Date.now() + endsIn;
  const tick = () => {
    if (!el.isConnected) { clearInterval(timer); timer = null; return; }
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    const text = el.dataset.style === 'count' ? String(Math.max(1, left)) : `0:${String(left).padStart(2, '0')}`;
    if (text === el.textContent) return;
    el.textContent = text;
    if (el.dataset.style !== 'count') { if (left <= 5 && left > 0) el.classList.add('party-hurry'); return; }
    partySound('tick');
    if (!reducedMotion()) el.animate([{ transform: 'scale(2.2)', opacity: 0 }, { transform: 'scale(0.92)', opacity: 1, offset: 0.6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
  };
  // A fresh countdown starts blank so its first numeral also pops in and ticks.
  if (el.dataset.style === 'count' && !el.dataset.run) { el.dataset.run = '1'; el.textContent = ''; }
  tick();
  timer = setInterval(tick, 200);
}
