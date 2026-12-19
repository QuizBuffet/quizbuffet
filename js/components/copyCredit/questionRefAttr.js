// data-qb-q="<cert>/<domain>/<id>" for an element that shows quiz content, read by the copy
// credit (initCopyCredit.js). Mixed quizzes take each question's own domain from _storageKey.
import { getRouteParams } from '../../router/initRouter.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';

export function questionRefAttr(question) {
  const route = getRouteParams();
  const { cert, domain } = splitStorageKey(question._storageKey || `${route.cert}--${route.domain}`);
  if (!cert || !domain || domain === '__mix__') return '';
  return ` data-qb-q="${cert}/${domain}/${question.id}"`;
}
