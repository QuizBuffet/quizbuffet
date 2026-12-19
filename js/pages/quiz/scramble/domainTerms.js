// Terms for a one-domain round: the test's terms that appear (whole word or phrase, any case)
// in that domain's questions, answers or keywords. Concept and acronym lists are per test, not
// per domain, so with fewer than `min` matches the round uses every term of the test (wide: true).
export function domainTerms(terms, questions, min) {
  const text = questions.map(q => [q.text, q.keyword, ...(q.answers || []).map(a => a.text)].join(' ')).join('\n');
  const esc = s => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const hit = terms.filter(t => new RegExp(`(?<![\\p{L}\\p{N}])${esc(t.a)}(?![\\p{L}\\p{N}])`, 'iu').test(text));
  return hit.length >= min ? { terms: hit, wide: false } : { terms, wide: true };
}
