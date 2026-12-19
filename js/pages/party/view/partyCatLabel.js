// A board category's label: the domain name, "Obj. 1.2" for a bare objective number, the
// objective text itself, or "Set 2" when a domain had too few objectives to split on.
import { partyEsc } from './partyEsc.js';
import { t } from '../../../i18n/t.js';

export function partyCatLabel(cat) {
  if (!cat) return '';
  if (cat.set) return t('party.set', { n: cat.set });
  return /^[\d.]+$/.test(cat.label) ? t('quiz.objective', { objective: cat.label }) : partyEsc(cat.label);
}
