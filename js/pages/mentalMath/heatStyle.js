// The game's gold warms up with every right answer in a row, with no end (owner 2026-12-30: the
// gold should change when you get one right and when the multiplier goes up; no colour limit, on
// to rainbows and gradients). Each multiplier step has its own colour (gold, deep gold, magenta,
// violet, blue, aqua, green) and each right answer inside a step nudges it; salmon is skipped so a
// streak never looks like a miss. From x8 the fills (keys, chips, bars) become two-colour
// gradients, from x15 a rainbow that turns a little with every right answer. All at oklch
// lightness 0.85, so text on the navy and the dark ink on the fills stay readable. A miss (combo 0)
// brings back the plain gold. Sets --h (text, frames, solid fills), --hd (pressed edges) and --hg
// (fills that may be a gradient).
import { MM } from '../../data/mentalMath.js';

const HUES = [88, 70, 350, 305, 255, 205, 150]; // oklch hue per multiplier step
const NUDGE = 5;                                  // degrees per right answer inside a step
const col = (h, c = 0.14) => `oklch(0.85 ${c} ${Math.round(((h % 360) + 360) % 360)})`;

export function heatStyle(combo) {
  if (!combo) return '';
  const step = Math.floor(combo / MM.COMBO_AT);
  const lap = Math.floor(step / HUES.length);
  const h = HUES[step % HUES.length] - (combo % MM.COMBO_AT) * NUDGE;
  const c = step ? 0.14 : 0.1 + (combo % MM.COMBO_AT) * 0.015;
  let fill = '';
  if (lap === 1) fill = `linear-gradient(135deg, ${col(h)}, ${col(HUES[(step + 2) % HUES.length])})`;
  else if (lap >= 2) {
    const turn = combo * 12;
    const stops = [0, 60, 120, 180, 240, 300, 360].map(d => col(turn + d)).join(', ');
    fill = `linear-gradient(${turn % 360}deg, ${stops})`;
  }
  const hd = `oklch(0.6 ${c.toFixed(3)} ${Math.round(((h % 360) + 360) % 360)})`;
  return ` style="--h: ${col(h, c)}; --hd: ${hd}${fill ? `; --hg: ${fill}` : ''}"`;
}
