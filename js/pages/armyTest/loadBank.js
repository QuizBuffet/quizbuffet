// The question bank (data/army-test/bank.json, written by scripts/build-army-test.mjs): opposites,
// analogies, sentences and arithmetic, each item with its id and level. Arithmetic answers are
// computed here from the expression, never stored.
import { evalExpr } from '../mentalMath/evalExpr.js';

let cache = null;
export function loadBank() {
  cache = cache || fetch('/data/army-test/bank.json').then(r => {
    if (!r.ok) throw new Error(r.status);
    return r.json();
  }).then(b => ({ ...b, arith: b.arith.map(x => ({ ...x, ans: evalExpr(x.x) })) }));
  cache.catch(() => { cache = null; });
  return cache;
}
