// One topic's practice record from storage: questions answered (the qb_<cert>--<domain> answers
// map), right answers, and misses. A question answered right after earlier misses keeps those
// misses (qb_errs_ counts every practice miss, plus Sudden Death and Daily Challenge misses, so
// heart-saved misses count); misses on questions not in the answers map (never practiced, or
// the topic was reset) are left out.
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { getErrorCounts } from '../../storage/getErrorCounts.js';

export function domainScore(key) {
  let answers = {};
  try { answers = getDomainProgress(key).answers; } catch (_) {}
  const errs = getErrorCounts(key);
  let n = 0, right = 0, misses = 0;
  const failed = [];
  for (const id of Object.keys(answers)) {
    const ok = answers[id] === true;
    n++;
    if (ok) right++; else failed.push(id);
    misses += Math.max(Number(errs[id]) || 0, ok ? 0 : 1);
  }
  return { n, right, misses, tries: right + misses, failed };
}
