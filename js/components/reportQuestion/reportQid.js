// { cert, domain, qid } for a question ("<cert>/<domain>#<id>", the same question_id the
// question_answered event sends). Mixed quizzes take the question's own domain from _storageKey.
// Null when the domain is unknown, so no control is drawn.
import { getRouteParams } from '../../router/initRouter.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';

export function reportQid(question) {
  const route = getRouteParams();
  const { cert, domain } = splitStorageKey(question._storageKey || `${route.cert}--${route.domain}`);
  if (!cert || !domain || domain === '__mix__' || question.id == null) return null;
  return { cert, domain, qid: `${cert}/${domain}#${question.id}` };
}
