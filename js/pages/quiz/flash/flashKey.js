// A card's id inside its cert's schedule: "<domain>#<id>" (ids repeat between domain files).
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';

export function flashKey(q) {
  return `${splitStorageKey(q._storageKey).domain}#${q.id}`;
}
