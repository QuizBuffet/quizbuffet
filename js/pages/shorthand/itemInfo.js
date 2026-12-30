// What a game item is: a stroke ('k'), a vowel ('v:a2') or a word-sign ('w:can'), the form that
// writes it, the mark under a vowel circle, and whether the player can write it on the pad (every
// form is one pen stroke; the dot and dash under a vowel are left to reading).
import { SH } from '../../data/shorthand.js';

export function itemInfo(id) {
  if (id.startsWith('v:')) {
    const v = SH.VOWELS[id.slice(2)];
    return { id, type: 'vowel', form: v.form, mark: v.mark, vowel: v, writable: !v.mark };
  }
  if (id.startsWith('w:')) {
    const b = SH.BRIEFS[id.slice(2)];
    return { id, type: 'brief', form: b.form, mark: '', brief: b, writable: true };
  }
  return { id, type: 'stroke', form: id, mark: '', writable: true };
}
