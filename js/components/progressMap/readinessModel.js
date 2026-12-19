// The progress map and ready meter for one test, from stored practice answers only.
// Topic score = right / (right + misses). A topic with fewer than PM.MIN answered questions is
// credited as if its missing answers up to PM.MIN were misses (an untried topic counts 0), so
// the meter only rises with real practice. Readiness = sum(weight x credit) / sum(weight), with
// the official domain weights, or every topic the same when the cert has bankWeights or a
// domain without a weight. Steady ("confident") once every topic has PM.MIN answers.
import { PM } from '../../data/progressMap.js';
import { domainScore } from './domainScore.js';

export function readinessModel(cert) {
  const weighted = !cert.bankWeights && cert.domains.every(d => d.weight > 0);
  const topics = cert.domains.map(d => {
    const s = domainScore(`${cert.slug}--${d.slug}`);
    const pct = s.tries ? Math.round((100 * s.right) / s.tries) : null;
    const state = !s.n ? 'untried' : s.n < PM.MIN ? 'early'
      : pct >= PM.STRONG ? 'strong' : pct >= PM.SHAKY ? 'shaky' : 'weak';
    const credit = s.n >= PM.MIN ? s.right / s.tries : s.right / (s.tries + PM.MIN - s.n);
    return { d, ...s, pct, state, credit, w: weighted ? d.weight : 1 };
  });
  const W = topics.reduce((a, x) => a + x.w, 0) || 1;
  const ready = Math.round((100 * topics.reduce((a, x) => a + x.w * x.credit, 0)) / W);
  const toGo = topics.filter(x => x.n < PM.MIN).length;
  // Weakest: the lowest-scoring tried topic under green. A yellow one only wins once no topic is
  // short of PM.MIN answers; until then the heaviest unfinished topic is suggested instead.
  const low = topics.filter(x => x.n >= PM.WEAK_MIN && x.pct < PM.STRONG)
    .sort((a, b) => a.pct - b.pct || b.w - a.w)[0];
  const weakest = low && (low.pct < PM.SHAKY || !toGo) ? low : null;
  const next = weakest ? null : topics.filter(x => x.n < PM.MIN)
    .sort((a, b) => b.w - a.w || a.n - b.n)[0] || null;
  const verdict = toGo ? 'early'
    : ready >= PM.READY && !topics.some(x => x.state === 'weak') ? 'ready'
    : ready >= PM.SHAKY ? 'close' : 'keep';
  return {
    topics, ready, toGo, weakest, next, verdict, weighted,
    answered: topics.reduce((a, x) => a + x.n, 0),
    green: topics.filter(x => x.state === 'strong').length,
  };
}
