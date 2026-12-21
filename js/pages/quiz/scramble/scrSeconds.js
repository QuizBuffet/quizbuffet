// Seconds on the current term's clock: frozen at cur.sec once the term is solved or skipped
// (the clock stops while the panel shows), else counted from cur.t0.
export function scrSeconds(cur) {
  if (!cur) return 0;
  if (cur.state !== 'play' && cur.sec != null) return cur.sec;
  return Math.max(0, (Date.now() - cur.t0) / 1000);
}
