// Updates the count-up clock in the game bar (m:ss since the term was shown).
export function tickScrClock(ctx) {
  const el = ctx.infoEl?.querySelector('.scr-clock');
  const cur = ctx.s?.cur;
  if (!el || !cur) return;
  const sec = Math.max(0, Math.floor((Date.now() - cur.t0) / 1000));
  el.textContent = `${Math.floor(sec / 60)}:${String(sec % 60).padStart(2, '0')}`;
}
