// The problems: data/mental-math/ray.json = { lessons: [{ l, topic, p: [[q, x, u], ...] }] },
// fetched once. Each problem gets its answer computed from x (never stored) and its level.
import { evalExpr } from './evalExpr.js';
import { levelOf } from './levelOf.js';

let cache = null;
export function loadRay() {
  if (!cache) {
    cache = fetch('/data/mental-math/ray.json').then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(d => d.lessons.map(ls => ({ l: ls.l, topic: ls.topic,
        p: ls.p.map(([q, x, u], i) => ({ key: `${ls.l}.${i}`, l: ls.l, q, x, u, a: evalExpr(x), lv: levelOf(x) })) })))
      .catch(e => { cache = null; throw e; });
  }
  return cache;
}
