// Listen settings from localStorage qb_listen: rate (0.75 to 1.5), pause (seconds to think;
// a stored pause no longer offered, such as the old 8, becomes the nearest choice), wake (keep
// the screen on while playing) and voices (chosen voiceURI per language).
import { LISTEN } from './listenOptions.js';

export function getListenPrefs() {
  let p = {};
  try { p = JSON.parse(localStorage.getItem('qb_listen') || '{}') || {}; } catch (_) {}
  const near = Number.isFinite(p.pause)
    ? LISTEN.PAUSES.reduce((a, b) => (Math.abs(b - p.pause) < Math.abs(a - p.pause) ? b : a))
    : LISTEN.PAUSE;
  return {
    rate: LISTEN.RATES.includes(p.rate) ? p.rate : 1,
    pause: near,
    wake: p.wake !== false,
    voices: p.voices && typeof p.voices === 'object' ? p.voices : {},
  };
}
