// Escapes a sentence and sets one name inside it in bold.
import { esc } from '../mentalMath/esc.js';

export function boldIn(sentence, name) {
  const n = esc(name);
  return esc(sentence).replace(n, `<b>${n}</b>`);
}
