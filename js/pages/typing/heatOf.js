// The heat level of a run right now, 0 to 3, from its live speed: right keys in the last
// TYPING.HEAT_MS as words a minute against TYPING.HEAT. It needs a second of typing to show and
// cools to 0 when the keys stop.
import { TYPING } from '../../data/typing.js';

export function heatOf(run, now) {
  const keys = run.recent.filter(at => now - at <= TYPING.HEAT_MS);
  if (keys.length < 5 || now - keys[0] < 1000 || now - keys[keys.length - 1] > 1500) return 0;
  const wpm = Math.min(TYPING.WPM_MAX, (keys.length / TYPING.WORD) * (60000 / TYPING.HEAT_MS));
  return TYPING.HEAT.filter(min => wpm >= min).length;
}
