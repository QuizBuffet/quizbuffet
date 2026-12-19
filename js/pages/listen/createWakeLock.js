// Keeps the screen on while Listen plays (Screen Wake Lock API). The browser drops the lock
// when the tab is hidden, so it is asked for again when the page is visible and still wanted.
// on()/off() follow play and pause; destroy() releases it for good on exit.
export function createWakeLock() {
  const supported = 'wakeLock' in navigator;
  let lock = null;
  let want = false;

  async function get() {
    if (!supported || lock || !want || document.visibilityState !== 'visible') return;
    try {
      const l = await navigator.wakeLock.request('screen');
      if (!want) { l.release().catch(() => {}); return; }
      lock = l;
      l.addEventListener('release', () => { if (lock === l) lock = null; });
    } catch (_) { lock = null; }
  }
  const onVis = () => { if (document.visibilityState === 'visible') get(); };
  document.addEventListener('visibilitychange', onVis);

  function off() {
    want = false;
    const l = lock;
    lock = null;
    l?.release().catch(() => {});
  }
  return {
    supported,
    on() { want = true; get(); },
    off,
    destroy() { off(); document.removeEventListener('visibilitychange', onVis); },
  };
}
