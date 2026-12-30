// The line under Learn it: the book's problem count, and once a lesson is started where the
// player is ("Lesson 3 of 17", the first lesson not finished, in the book's order) or that every
// lesson is done. Counts come from the generated MM_COUNTS, so the book need not load.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { MM_COUNTS } from '../../data/mentalMathCounts.js';

export function learnLine(lessons = {}) {
  const n = fmtNum(MM_COUNTS.problems), total = MM_COUNTS.lessons.length;
  const started = MM_COUNTS.lessons.some(l => lessons[l]);
  if (!started) return t('mm.learnSub', { n, total });
  const at = MM_COUNTS.lessons.findIndex(l => !lessons[l]?.done);
  if (at < 0) return t('mm.learnDone', { n, total });
  return t('mm.learnAt', { at: at + 1, total, n });
}
