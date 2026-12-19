// Listen settings from localStorage qb_listen: rate (0.75 to 1.5), pause (seconds to think),
// wake (keep the screen on while playing) and voices (chosen voiceURI per language).
import { LISTEN } from './listenOptions.js';

export function getListenPrefs() {
  let p = {};
  try { p = JSON.parse(localStorage.getItem('qb_listen') || '{}') || {}; } catch (_) {}
  return {
    rate: LISTEN.RATES.includes(p.rate) ? p.rate : 1,
    pause: LISTEN.PAUSES.includes(p.pause) ? p.pause : LISTEN.PAUSE,
    wake: p.wake !== false,
    voices: p.voices && typeof p.voices === 'object' ? p.voices : {},
  };
}
