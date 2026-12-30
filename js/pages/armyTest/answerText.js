// An answer as words for the review list: the number (with its unit), Same or Opposite, True or
// False, or the analogy's chosen word; "No answer" when skipped or out of time.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function answerText(partId, item, v) {
  if (v === null || v === undefined) return t('at.noAnswer');
  if (partId === 'opp') return t(v === 's' ? 'at.same' : 'at.opposite');
  if (partId === 'sent') return t(v ? 'at.true' : 'at.false');
  if (partId === 'anal') return item.ch[v];
  return fmtNum(v) + (item.u ? ` ${item.u}` : '');
}
