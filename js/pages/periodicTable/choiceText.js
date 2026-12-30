// What a choice button says for a question kind: the name (symbol to name), the symbol (name to
// symbol), or both (atomic number).
import { elementOf } from './elementOf.js';

export function choiceText(kind, z) {
  const el = elementOf(z);
  return kind === 'sym' ? el.n : kind === 'name' ? el.s : `${el.s} · ${el.n}`;
}
