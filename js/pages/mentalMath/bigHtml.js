// A number for a tile: the short form on screen, the exact number in the tooltip and for screen
// readers when the short form differs (fmtBig).
import { fmtBig } from './fmtBig.js';

export function bigHtml(n, id = '') {
  const { text, full } = fmtBig(n);
  const at = id ? ` id="${id}"` : '';
  if (text === full) return `<b${at}>${text}</b>`;
  return `<b${at} title="${full}"><span aria-hidden="true">${text}</span><span class="mm-sr">${full}</span></b>`;
}
