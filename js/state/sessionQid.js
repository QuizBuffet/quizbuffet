// A question's id inside a practice session's sessionStorage lists (order, pending explanation,
// failed, results). A domain quiz uses the bare id, as it always has; a mixed quiz (the question
// carries _storageKey) uses "<domain>#<id>", since ids repeat between the domain files of some
// certs (cpa-reg, ceh, ...), so a bare id could point at a question from the wrong domain.
// The cross-test starred session (_xq, pages/quiz/starred) adds the cert: "<cert>--<domain>#<id>",
// since two tests can share a domain slug and an id.
export function sessionQid(q) {
  if (q._xq) return `${q._storageKey}#${q.id}`;
  if (!q._storageKey) return q.id;
  const i = q._storageKey.indexOf('--');
  return `${i < 0 ? q._storageKey : q._storageKey.slice(i + 2)}#${q.id}`;
}
