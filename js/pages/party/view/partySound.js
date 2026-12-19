// Make it social sound effects, synthesised with the Web Audio API (no files, no library), gentle
// volume. Silent until the player has tapped once in the game (browsers block audio before a
// gesture; unlockPartySound is called on the first tap) and whenever the site sound setting
// (utils/soundPref.js, the game bar's mute button) is off. Haptics ride on the same setting.
import { getSoundEnabled } from '../../../utils/soundPref.js';

let ctx = null;
const VOL = 0.16;

export function unlockPartySound() {
  try {
    if (!ctx) ctx = new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
  } catch (_) { ctx = null; }
}

function note(freq, at, dur, { type = 'sine', gain = VOL, to = 0 } = {}) {
  const o = ctx.createOscillator();
  const g = ctx.createGain();
  o.type = type;
  o.frequency.setValueAtTime(freq, at);
  if (to) o.frequency.exponentialRampToValueAtTime(to, at + dur);
  g.gain.setValueAtTime(0.0001, at);
  g.gain.exponentialRampToValueAtTime(gain, at + 0.012);
  g.gain.exponentialRampToValueAtTime(0.0001, at + dur);
  o.connect(g).connect(ctx.destination);
  o.start(at);
  o.stop(at + dur + 0.02);
}

const SOUNDS = {
  tick: n => note(660, n, 0.08, { type: 'triangle' }),
  go: n => { note(880, n, 0.12, { type: 'triangle' }); note(1320, n + 0.09, 0.22, { type: 'triangle' }); },
  buzz: n => note(520, n, 0.07, { type: 'square', gain: VOL * 0.35 }),
  correct: n => [523, 659, 784].forEach((f, i) => note(f, n + i * 0.08, 0.22)),
  wrong: n => note(220, n, 0.3, { type: 'sawtooth', gain: VOL * 0.45, to: 120 }),
  tally: n => { for (let i = 0; i < 6; i++) note(1200 + i * 60, n + i * 0.06, 0.04, { type: 'square', gain: VOL * 0.25 }); },
  combo: n => note(300, n, 0.45, { type: 'sawtooth', gain: VOL * 0.4, to: 1200 }),
  lead: n => { note(587, n, 0.12, { type: 'triangle' }); note(880, n + 0.1, 0.2, { type: 'triangle' }); },
  pop: n => note(420, n, 0.09, { to: 900 }),
  fanfare: n => [[523, 0], [659, 0.14], [784, 0.28], [1047, 0.46]].forEach(([f, d]) => { note(f, n + d, d === 0.46 ? 0.7 : 0.16, { type: 'triangle' }); note(f / 2, n + d, 0.16, { gain: VOL * 0.5 }); }),
};
const BUZZ = { correct: [30, 40, 60], wrong: [120] };

export function partySound(name) {
  if (!getSoundEnabled()) return;
  if (BUZZ[name]) try { navigator.vibrate?.(BUZZ[name]); } catch (_) {}
  if (!ctx || ctx.state !== 'running' || !SOUNDS[name]) return;
  SOUNDS[name](ctx.currentTime + 0.01);
}
