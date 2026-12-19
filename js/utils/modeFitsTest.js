// False when a mode cannot play on this test: Word Scramble needs SCRAMBLE.MIN_TERMS playable
// terms (js/data/scrambleTests.js, written by scripts/build-scramble.mjs). Every other mode fits.
import { SCRAMBLE_TESTS } from '../data/scrambleTests.js';

export function modeFitsTest(modeId, certSlug) {
  return modeId !== 'word-scramble' || !!SCRAMBLE_TESTS[certSlug];
}
