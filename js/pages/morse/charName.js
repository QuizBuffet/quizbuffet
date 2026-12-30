// A character as players read it: the letter or figure itself, or a punctuation mark's sign with
// its name for screen readers.
import { t } from '../../i18n/t.js';
import { MORSE } from '../../data/morse.js';
import { esc } from '../mentalMath/esc.js';

export function charName(ch) {
  const p = MORSE.PUNCT.find(x => x[0] === ch);
  if (!p) return esc(ch);
  return `<span aria-hidden="true">${esc(ch)}</span><span class="mm-sr">${esc(t(`mc.p.${p[2]}`))}</span>`;
}
