// The ten cases (data/detective/cases.json, checked by the build). Loaded once per page.
import { DT } from '../../data/detective.js';

let cache = null;
export function loadCases() {
  cache = cache || fetch(DT.DATA).then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  });
  cache.catch(() => { cache = null; });
  return cache;
}
