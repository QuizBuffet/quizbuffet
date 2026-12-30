// Arrow keys on the board: moves the one tabbable square up, down, left or right (as the board is
// seen, so a flipped board keeps "up" up) and focuses it.
const STEP = { ArrowUp: [0, 1], ArrowDown: [0, -1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] };

export function moveFocus(ctx, from, key) {
  const g = ctx.g;
  let [df, dr] = STEP[key];
  if (g.player === 'b') { df = -df; dr = -dr; }
  const f = (from & 7) + df, r = (from >> 3) + dr;
  if (f < 0 || f > 7 || r < 0 || r > 7) return;
  const sq = r * 8 + f;
  for (const b of ctx.root.querySelectorAll('.ch-sq')) b.tabIndex = Number(b.dataset.sq) === sq ? 0 : -1;
  g.focus = sq;
  ctx.root.querySelector(`.ch-sq[data-sq="${sq}"]`)?.focus();
}
