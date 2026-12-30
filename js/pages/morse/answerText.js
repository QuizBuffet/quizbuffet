// An answer in words for the verdict and the review: the character, the dots and dashes sent, or
// the typed word.
import { t } from '../../i18n/t.js';

export function answerText(q, got) {
  if (got === null || got === undefined || got === '') return t('mc.noAnswer');
  if (q.kind === 'tap') return [...got].map(s => (s === '-' ? '-' : '.')).join(' ');
  return got;
}
