// A short piano-like tone at a note's real pitch (Web Audio, no sound files): a few sine partials
// with a fast attack and a falling decay. Silent when the site sound setting is off (qb_sound).
import { getSoundEnabled } from '../../utils/soundPref.js';

let ac = null;

export function playNote(midi) {
  if (!getSoundEnabled()) return;
  const AC = window.AudioContext || window.webkitAudioContext;
  if (!AC) return;
  try {
    ac = ac || new AC();
    if (ac.state === 'suspended') ac.resume();
    const t0 = ac.currentTime + 0.01;
    const f = 440 * 2 ** ((midi - 69) / 12);
    const out = ac.createGain();
    out.gain.setValueAtTime(0.0001, t0);
    out.gain.exponentialRampToValueAtTime(0.3, t0 + 0.008);
    out.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.8);
    out.connect(ac.destination);
    [[1, 1], [2, 0.42], [3, 0.2], [4, 0.1], [5, 0.05]].forEach(([k, a]) => {
      const o = ac.createOscillator(), g = ac.createGain();
      o.frequency.value = f * k;
      g.gain.setValueAtTime(a, t0);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + 1.8 / k);
      o.connect(g); g.connect(out);
      o.start(t0); o.stop(t0 + 1.9);
    });
  } catch { /* no audio on this device */ }
}
