// Shows m:ss until endsAt in el, then calls onEnd. Stops (calling onGone) once el leaves the page.
export function countdown(el, endsAt, onEnd, onGone) {
  let timer = 0;
  const tick = () => {
    if (!el || !el.isConnected) { clearInterval(timer); timer = -1; if (onGone) onGone(); return; }
    const left = Math.max(0, endsAt - Date.now());
    const s = Math.ceil(left / 1000);
    el.textContent = `${Math.floor(s / 60)}:${String(s % 60).padStart(2, '0')}`;
    el.classList.toggle('toefl-clock-low', s <= 60);
    if (left <= 0) { clearInterval(timer); timer = -1; onEnd(); }
  };
  tick();
  if (timer !== -1) timer = setInterval(tick, 1000);
}
