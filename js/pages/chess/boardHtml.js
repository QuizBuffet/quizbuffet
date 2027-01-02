// The board as 64 buttons in a grid (drawn the same at build time and in the browser). view:
// { flip: Black at the bottom, sel: the picked square, targets: squares it can go to, last: the
// last move { from, to }, check: the square of a king in check, guide: the move a guided lesson asks for, guarded: squares a stalemated king cannot step on, play: squares are tappable,
// focus: the square that takes Tab (the others are reached with the arrow keys) }.
import { pieceSvg } from './pieceSvg.js';
import { sqLabel } from './sqLabel.js';
import { sqName } from './sqName.js';
import { posText } from './posText.js';

const CROSS = '<svg viewBox="0 0 24 24"><path d="M4 4l16 16M20 4L4 20" fill="none" stroke="#fff" stroke-width="7" stroke-linecap="round"/><path d="M4 4l16 16M20 4L4 20" fill="none" stroke="#a3200f" stroke-width="4" stroke-linecap="round"/></svg>';

export function boardHtml(b, view = {}) {
  const { flip = false, sel = -1, targets = [], last = null, check = -1, play = false, focus = -1, guide = null, guarded = [] } = view;
  let cells = '';
  for (let row = 0; row < 8; row++) {
    for (let col = 0; col < 8; col++) {
      const r = flip ? row : 7 - row, f = flip ? 7 - col : col, sq = r * 8 + f;
      const cls = ['ch-sq', (r + f) % 2 ? 'ch-l' : 'ch-d'];
      if (sq === sel) cls.push('ch-sel');
      if (targets.includes(sq)) cls.push(b[sq] ? 'ch-tc' : 'ch-tg');
      if (last && (sq === last.from || sq === last.to)) cls.push('ch-last');
      if (guide && (sq === guide.from || sq === guide.to)) cls.push(sq === guide.from ? 'ch-gf' : 'ch-gt');
      if (sq === check) cls.push('ch-chk');
      const coord = `${col === 0 ? `<span class="ch-rk" aria-hidden="true">${r + 1}</span>` : ''}${row === 7 ? `<span class="ch-fl" aria-hidden="true">${sqName(sq)[0]}</span>` : ''}`;
      const inner = `${coord}${b[sq] ? pieceSvg(b[sq]) : ''}${guarded.includes(sq) ? `<span class="ch-nogo${b[sq] ? ' ch-nogo-p' : ''}" aria-hidden="true">${CROSS}</span>` : ''}`;
      cells += play
        ? `<button type="button" class="${cls.join(' ')}" data-sq="${sq}" aria-label="${sqLabel(b, sq)}"${sq === sel ? ' aria-pressed="true"' : ''} tabindex="${sq === focus ? 0 : -1}">${inner}</button>`
        : `<span class="${cls.join(' ')}">${inner}</span>`;
    }
  }
  // a picture board (static page) is one image to a screen reader, its pieces read as a list
  return play ? `<div class="ch-board" role="group" aria-label="${view.label || ''}">${cells}</div>`
    : `<div class="ch-board ch-pic" role="img" aria-label="${posText(b)}">${cells}</div>`;
}
