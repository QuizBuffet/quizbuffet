// Keyframes that carry a box from where it is, around the screen centre on a tightening spiral,
// into the centre. dx, dy: from the box centre to the screen centre.
export function spiralFrames(dx, dy, turnDir) {
  const r0 = Math.hypot(dx, dy), a0 = Math.atan2(-dy, -dx);
  const frames = [];
  for (let k = 0; k <= 6; k++) {
    const t = k / 6;
    const r = r0 * Math.pow(1 - t, 1.25);
    const a = a0 + turnDir * t * 2.4;
    const x = dx + Math.cos(a) * r, y = dy + Math.sin(a) * r;
    frames.push({ transform: `translate(${x.toFixed(1)}px, ${y.toFixed(1)}px) scale(${(1 - t * 0.98).toFixed(3)})`, opacity: k === 6 ? 0 : 1 });
  }
  return frames;
}
