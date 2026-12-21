// The start screen title set in type blocks, one row per word of the mode's name ("WORD" over
// "SCRAMBLE"), each letter its own tilted block (scrBlockLook). Decorative: aria-hidden, the
// real heading is a visually hidden h1 beside it. Returns HTML.
import { scrBlockLook } from './scrBlockLook.js';
import { scrEsc } from './scrEsc.js';
import { scrUpper } from './scrUpper.js';

export function scrTitleHtml(title, lang) {
  return `<div class="scr-title" aria-hidden="true">${String(title).split(/\s+/).filter(Boolean).map((w, row) => {
    const chars = [...w];
    return `<span class="scr-trow${row ? '' : ' scr-trow1'}" style="--n:${chars.length}">${chars.map((ch, i) => {
      const { c, r } = scrBlockLook(i);
      return `<span class="scr-blk scr-c-${c}" style="--r:${r}deg">${scrEsc(scrUpper(ch, lang))}</span>`;
    }).join('')}</span>`;
  }).join('')}</div>`;
}
