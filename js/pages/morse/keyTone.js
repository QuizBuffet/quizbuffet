// The tone heard while the Tap it key is held (on true) and stopped on release (false). Silent
// when the site sound setting is off.
import { MORSE } from '../../data/morse.js';
import { getSoundEnabled } from '../../utils/soundPref.js';
import { audioCtx } from './audioCtx.js';

let held = null;

export function keyTone(on) {
  const ac = held ? held.ac : null;
  if (held) {
    const now = held.ac.currentTime;
    held.g.gain.cancelScheduledValues(now);
    held.g.gain.setValueAtTime(held.g.gain.value, now);
    held.g.gain.linearRampToValueAtTime(0, now + 0.005);
    held.osc.stop(now + 0.02);
    held = null;
  }
  if (!on || !getSoundEnabled()) return;
  const a = ac || audioCtx();
  if (!a) return;
  const osc = a.createOscillator(), g = a.createGain();
  osc.frequency.value = MORSE.FREQ;
  g.gain.setValueAtTime(0, a.currentTime);
  g.gain.linearRampToValueAtTime(0.25, a.currentTime + 0.005);
  osc.connect(g).connect(a.destination);
  osc.start();
  held = { ac: a, osc, g };
}
