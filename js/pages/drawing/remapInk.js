// The paper of a cursive item changes size when the result appears or the window turns, and the
// letter is refitted keeping its shape; the ink (kept from 0 to 1 across the paper) is moved the
// same way, so it stays on the letter instead of stretching with the paper.
import { glyphFit } from './glyphFit.js';

export function remapInk(ink, id, from, to) {
  if (!from || (from.w === to.w && from.h === to.h)) return ink;
  const a = glyphFit(id, from.w, from.h); const b = glyphFit(id, to.w, to.h);
  const [ax, ay] = a.map([0, 0]); const [bx, by] = b.map([0, 0]);
  const k = b.scale / a.scale;
  return ink.map(st => st.map(([x, y, ms]) => [(bx + (x * from.w - ax) * k) / to.w, (by + (y * from.h - ay) * k) / to.h, ms]));
}
