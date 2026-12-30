// Plays characters as beeps (toneSteps at MORSE.UNIT_MS a dot, a MORSE.FREQ sine with soft 5 ms
// edges so nothing clicks). Silent when the site sound setting is off (utils/soundPref.js). A new
// call stops the one still playing.
import { MORSE } from '../../data/morse.js';
import { getSoundEnabled } from '../../utils/soundPref.js';
import { audioCtx } from './audioCtx.js';
import { toneSteps } from './toneSteps.js';

let last = null;

export function playCode(codes) {
  if (last) { try { last.disconnect(); } catch { /* already gone */ } last = null; }
  if (!getSoundEnabled()) return;
  const ac = audioCtx();
  if (!ac) return;
  const out = ac.createGain();
  out.connect(ac.destination);
  last = out;
  const t0 = ac.currentTime + 0.05, u = MORSE.UNIT_MS / 1000, edge = 0.005;
  for (const [start, len] of toneSteps(codes)) {
    const osc = ac.createOscillator(), g = ac.createGain();
    osc.frequency.value = MORSE.FREQ;
    const a = t0 + start * u, b = a + len * u;
    g.gain.setValueAtTime(0, a);
    g.gain.linearRampToValueAtTime(0.25, a + edge);
    g.gain.setValueAtTime(0.25, b - edge);
    g.gain.linearRampToValueAtTime(0, b);
    osc.connect(g).connect(out);
    osc.start(a);
    osc.stop(b + 0.01);
  }
}
