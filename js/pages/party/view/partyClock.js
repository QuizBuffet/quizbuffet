// Ticks the countdown ("3, 2, 1") or the question clock ("0:14") on the current screen from a
// deadline on this phone's own clock (the host sends time left, not a time of day).
let timer = null;

export function partyClock(root, endsIn) {
  if (timer) clearInterval(timer);
  timer = null;
  const el = root.querySelector('.party-clock');
  if (!el || !endsIn) { if (el && el.dataset.style === 'clock') el.textContent = ''; return; }
  const end = Date.now() + endsIn;
  const tick = () => {
    if (!el.isConnected) { clearInterval(timer); timer = null; return; }
    const left = Math.max(0, Math.ceil((end - Date.now()) / 1000));
    el.textContent = el.dataset.style === 'count' ? String(Math.max(1, left)) : `0:${String(left).padStart(2, '0')}`;
  };
  tick();
  timer = setInterval(tick, 200);
}
