// Which staff a note is drawn on: the step's clef, or on the grand staff the treble from C4 up and
// the bass below it (middle C on either, by the caller's coin).
import { pitch } from './pitch.js';

export function staffOf(name, clef, coin = 0) {
  if (clef !== 'grand') return clef;
  const d = pitch(name).d, c4 = pitch('C4').d;
  if (d === c4 && pitch(name).acc === 0) return coin < 0.5 ? 'treble' : 'bass';
  return d >= c4 ? 'treble' : 'bass';
}
