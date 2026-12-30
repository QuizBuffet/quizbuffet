// The lines and documents (data/famous-words/bank.json, written by scripts/build-famous-words.mjs
// after every line was checked against its official transcript), with lookups by id.
import { FW } from '../../data/famousWords.js';

let cache = null;
export function loadBank() {
  cache = cache || fetch(FW.BANK).then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(b => ({ ...b, doc: Object.fromEntries(b.docs.map(d => [d.id, d])), line: Object.fromEntries(b.lines.map(l => [l.id, l])) }));
  cache.catch(() => { cache = null; });
  return cache;
}
