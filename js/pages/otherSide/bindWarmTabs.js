// The warm-up box holds one slide per game: the tabs on top change it (arrow keys too), and so
// does a sideways swipe. Both slides share one grid cell, so the box keeps its height.
export function bindWarmTabs(box) {
  const tabs = [...box.querySelectorAll('[role=tab]')];
  const slides = tabs.map(tab => box.querySelector(`#${tab.getAttribute('aria-controls')}`));
  const show = (k, focus) => {
    tabs.forEach((tab, j) => {
      tab.disabled = false;
      tab.setAttribute('aria-selected', String(j === k));
      tab.tabIndex = j === k ? 0 : -1;
      slides[j].classList.toggle('os-slide-off', j !== k);
    });
    if (focus) tabs[k].focus();
  };
  const now = () => tabs.findIndex(tab => tab.getAttribute('aria-selected') === 'true');
  const step = (d, focus) => show((now() + d + tabs.length) % tabs.length, focus);
  tabs.forEach((tab, k) => tab.addEventListener('click', () => show(k)));
  box.querySelector('[role=tablist]').addEventListener('keydown', e => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); step(e.key === 'ArrowRight' ? 1 : -1, true); }
  });
  let x = 0; let y = 0;
  box.addEventListener('touchstart', e => { x = e.touches[0].clientX; y = e.touches[0].clientY; }, { passive: true });
  box.addEventListener('touchend', e => {
    const dx = e.changedTouches[0].clientX - x; const dy = e.changedTouches[0].clientY - y;
    const k = now() + (dx < 0 ? 1 : -1);
    if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 2 && tabs[k]) show(k);
  }, { passive: true });
  show(0);
}
