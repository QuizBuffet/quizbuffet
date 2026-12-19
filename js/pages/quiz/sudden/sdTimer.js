// Optional per-question countdown for Sudden Death, shown in #question-timer. The deadline is
// stored on the run, so a reload does not reset the clock. Stops itself when the page changes.
let interval = null;

export function stopSdTimer() {
  if (interval) clearInterval(interval);
  interval = null;
}

export function startSdTimer(deadline, onTimeUp) {
  stopSdTimer();
  const el = document.getElementById('question-timer');
  const tick = () => {
    if (!el || !el.isConnected) { stopSdTimer(); return; }
    const left = Math.max(0, Math.ceil((deadline - Date.now()) / 1000));
    el.textContent = `0:${String(left).padStart(2, '0')}`;
    if (left === 0) { stopSdTimer(); onTimeUp(); }
  };
  tick();
  if (deadline > Date.now()) interval = setInterval(tick, 250);
}
