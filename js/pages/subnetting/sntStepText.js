// One worked step as HTML: its i18n sentence with every value escaped, except values whose
// name ends in Html (trusted markup such as 2<sup>6</sup>). Shared by the page and the build.
import { t } from '../../i18n/t.js';
import { sntEsc } from './sntEsc.js';

export function sntStepText(step, tr = t) {
  const vars = {};
  for (const [k, v] of Object.entries(step.vars)) vars[k] = k.endsWith('Html') ? v : sntEsc(v);
  return tr(step.key, vars);
}
