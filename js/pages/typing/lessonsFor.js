// The key lessons for a keyboard layout: the QWERTY list, with the keys lessons that differ on
// AZERTY swapped (and given their own id, so results are kept per layout).
import { TYPING_LESSONS, TYPING_AZERTY_KEYS } from '../../data/typingLessons.js';

const azerty = TYPING_LESSONS.map(l => (TYPING_AZERTY_KEYS[l.id] ? { ...l, id: `az-${TYPING_AZERTY_KEYS[l.id]}`, keys: TYPING_AZERTY_KEYS[l.id] } : l));

export function lessonsFor(kb) {
  return kb === 'azerty' ? azerty : TYPING_LESSONS;
}
