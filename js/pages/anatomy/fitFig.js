// Sizes the drawing to fill its stage without changing its shape (a tall femur and a wide pelvis
// both fit), so the game never needs the page to scroll. Run after each draw and on resize.
export function fitFig(root) {
  const stage = root.querySelector('.an-stage');
  const fig = stage?.querySelector('.an-fig');
  if (!fig) return;
  const ratio = Number(fig.dataset.w) / Number(fig.dataset.h);
  const w = stage.clientWidth;
  const h = stage.clientHeight;
  if (!w || !h) return;
  const width = Math.min(w, h * ratio);
  fig.style.width = `${Math.floor(width)}px`;
  fig.style.height = `${Math.floor(width / ratio)}px`;
}
