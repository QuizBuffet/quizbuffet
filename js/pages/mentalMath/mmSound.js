// Mental math game sounds (owner's sound sheet, 2026-12-30). No audio files: every sound is made
// on the spot with the Web Audio API. mmSound(name, arg) plays one of: tap, delete, start, correct,
// combo, wrong (soft, never a buzzer), skip, levelup, tick, timeup, star (arg 1 to 3), finish,
// badge, stamp (Is this rude?: a rubber stamp landing). Silent while the site sound setting (qb_sound, utils/soundPref.js) is off; only ever
// called from or after a tap or key press, so the browser lets it play; it never throws.
import { getSoundEnabled } from '../../utils/soundPref.js';

let ac = null;
let master = null;

function ready() {
  if (!getSoundEnabled()) return false;
  try {
    if (!ac) {
      const AC = window.AudioContext || window.webkitAudioContext;
      if (!AC) return false;
      ac = new AC();
      master = ac.createGain();
      master.gain.value = 0.5;
      master.connect(ac.destination);
    }
    if (ac.state === 'suspended') ac.resume();
    return true;
  } catch (_) { return false; }
}

// one note: frequency in Hz, start offset and length in seconds
function note(freq, at, len, type = 'triangle', vol = 0.3, slideTo = 0) {
  const t = ac.currentTime + at;
  const osc = ac.createOscillator();
  const gain = ac.createGain();
  osc.type = type;
  osc.frequency.setValueAtTime(freq, t);
  if (slideTo) osc.frequency.exponentialRampToValueAtTime(slideTo, t + len);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(vol, t + 0.012);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + len);
  osc.connect(gain);
  gain.connect(master);
  osc.start(t);
  osc.stop(t + len + 0.03);
}

const N = { E3: 164.81, G3: 196.0, A3: 220.0, C4: 261.63, E4: 329.63, G4: 392.0, C5: 523.25, D5: 587.33, E5: 659.25, G5: 783.99, A5: 880.0, C6: 1046.5, E6: 1318.5, G6: 1567.98 };

const SOUNDS = {
  tap: () => note(N.C5, 0, 0.06, 'triangle', 0.18),
  delete: () => note(N.G4, 0, 0.07, 'triangle', 0.16, N.E4),
  start: () => { note(N.C5, 0, 0.1, 'triangle', 0.28); note(N.G5, 0.09, 0.18, 'triangle', 0.28); },
  correct: () => { note(N.E5, 0, 0.1, 'triangle', 0.3); note(N.A5, 0.09, 0.2, 'triangle', 0.3); },
  combo: () => { note(N.C5, 0, 0.09); note(N.E5, 0.07, 0.09); note(N.G5, 0.14, 0.09); note(N.C6, 0.21, 0.26, 'triangle', 0.32); },
  wrong: () => { note(N.G3, 0, 0.16, 'sine', 0.3); note(N.E3, 0.14, 0.28, 'sine', 0.3); },
  stamp: () => { note(150, 0, 0.11, 'sine', 0.5, 62); note(330, 0, 0.03, 'square', 0.05, 120); },
  skip: () => note(N.A3, 0, 0.12, 'sine', 0.2, N.E3),
  levelup: () => { note(N.C5, 0, 0.1); note(N.E5, 0.09, 0.1); note(N.G5, 0.18, 0.1); note(N.C6, 0.27, 0.14, 'triangle', 0.32); note(N.E6, 0.38, 0.34, 'sine', 0.26); note(N.G6, 0.38, 0.34, 'sine', 0.16); },
  tick: () => note(N.A5, 0, 0.04, 'square', 0.07),
  timeup: () => { note(N.G4, 0, 0.14); note(N.E4, 0.13, 0.14); note(N.C4, 0.26, 0.4); },
  star: which => { const f = [N.C5, N.E5, N.G5][Math.max(1, Math.min(3, which || 1)) - 1]; note(f, 0, 0.22); note(f * 2, 0.02, 0.22, 'sine', 0.14); },
  finish: () => { note(N.C5, 0, 0.14, 'triangle', 0.28); note(N.G4, 0.13, 0.12, 'triangle', 0.26); note(N.C5, 0.25, 0.12, 'triangle', 0.28); note(N.E5, 0.37, 0.12, 'triangle', 0.28); note(N.G5, 0.49, 0.5); note(N.C5, 0.49, 0.5, 'sine', 0.2); note(N.E5, 0.49, 0.5, 'sine', 0.2); },
  badge: () => { note(N.G5, 0, 0.1, 'triangle', 0.28); note(N.C6, 0.1, 0.1); note(N.E6, 0.2, 0.4, 'sine', 0.26); note(N.G6, 0.24, 0.36, 'sine', 0.14); },
};

export function mmSound(name, arg) {
  const fn = SOUNDS[name];
  if (!fn || !ready()) return;
  try { fn(arg); } catch (_) { /* never break the game over a sound */ }
}
