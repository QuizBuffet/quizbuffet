// Where a practice question's star is stored: its cert, its own domain (a mixed quiz question
// carries _storageKey; a domain quiz uses the session key) and the key "<domain>#<id>".
import { splitStorageKey } from '../../analytics/splitStorageKey.js';

export function starRef(q, sessionKey) {
  const { cert, domain } = splitStorageKey(q._storageKey || sessionKey);
  return { cert, domain, key: `${domain}#${q.id}` };
}
