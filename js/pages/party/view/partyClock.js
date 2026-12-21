// Ticks the countdown ("3, 2, 1") or the question clock on the current screen from a deadline
// on this phone's own clock (the host sends time left, not a time of day). The question clock is
// a ring (partyRingHtml: seconds left, --p the share of time left, .party-hurry for the last five
// seconds), and it keeps the speed bonus note in step with js/data/party.js: full under
// SPEED_FULL_MS, shrinking until SPEED_ZERO_MS, then gone.
import { PARTY } from '../../../data/party.js';
import { partySound } from './partySound.js';
import { reducedMotion } from '../../../utils/reducedMotion.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

let timer = null;

export function partyClock(root, endsIn) {
  if (timer) clearInterval(timer);
  timer = null;
  const el = root.querySelector('.party-clock');
  if (!el || !endsIn) return;
  const end = Date.now() + endsIn;
  const ring = el.dataset.style === 'ring';
  const total = Number(el.dataset.total) || endsIn;
  const num = ring ? el.querySelector('.pt-ring-n') : el;
  const speed = root.querySelector('.pt-speed');
  const tick = () => {
    if (!el.isConnected) { clearInterval(timer); timer = null; return; }
    const ms = Math.max(0, end - Date.now());
    const left = Math.ceil(ms / 1000);
    if (ring) {
      el.style.setProperty('--p', (ms / total).toFixed(3));
      if (speed) {
        const gone = total - ms;
        const note = t(gone < PARTY.SPEED_FULL_MS ? 'party.speedFull' : gone < PARTY.SPEED_ZERO_MS ? 'party.speedShrink' : 'party.speedGone');
        if (speed.textContent !== note) speed.textContent = note;
      }
    }
    const text = el.dataset.style === 'count' ? String(Math.max(1, left)) : fmtNum(left);
    if (text === num.textContent) return;
    num.textContent = text;
    if (el.dataset.style !== 'count') { if (left <= 5 && left > 0) el.classList.add('party-hurry'); return; }
    partySound('tick');
    if (!reducedMotion()) el.animate([{ transform: 'scale(2.2)', opacity: 0 }, { transform: 'scale(0.92)', opacity: 1, offset: 0.6 }, { transform: 'scale(1)', opacity: 1 }], { duration: 480, easing: 'cubic-bezier(.2,.9,.3,1.2)' });
  };
  // A fresh countdown starts blank so its first numeral also pops in and ticks.
  if (el.dataset.style === 'count' && !el.dataset.run) { el.dataset.run = '1'; el.textContent = ''; }
  tick();
  timer = setInterval(tick, 200);
}
