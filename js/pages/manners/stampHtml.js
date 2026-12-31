// The rubber stamp with an answer (RUDE, FINE, IT DEPENDS) on the corner of a white card. Decoration
// for the eye only: the same answer is always in the text beside it.
import { esc } from '../mentalMath/esc.js';
import { ansLabel } from './ansLabel.js';

export function stampHtml(a) {
  return `<span class="mn-stamp mn-c-${a}" aria-hidden="true">${esc(ansLabel(a))}</span>`;
}
