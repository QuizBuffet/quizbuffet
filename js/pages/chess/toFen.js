// A position back to its FEN string (see parseFen).
import { sqName } from './sqName.js';

export function toFen(pos) {
  const rows = [];
  for (let r = 7; r >= 0; r--) {
    let row = '', gap = 0;
    for (let f = 0; f < 8; f++) {
      const p = pos.b[r * 8 + f];
      if (!p) { gap += 1; continue; }
      if (gap) { row += gap; gap = 0; }
      row += p;
    }
    rows.push(row + (gap || ''));
  }
  return `${rows.join('/')} ${pos.turn} ${pos.castle || '-'} ${pos.ep < 0 ? '-' : sqName(pos.ep)} ${pos.half} ${pos.full}`;
}
