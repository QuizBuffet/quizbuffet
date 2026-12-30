// "the first 20 elements" or "all 118 elements" for a learning step (1 to 3).
import { t } from '../../i18n/t.js';
import { PT } from '../../data/periodicTable.js';

export function rangeText(step) {
  const n = PT.STEPS[step - 1];
  return t(n === PT.STEPS[PT.STEPS.length - 1] ? 'pt.rangeAll' : 'pt.rangeFirst', { n });
}
