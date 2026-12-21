// The answer row of one term: a group per word (nowrap, sized by its letter count --scr-n), a
// button per letter or digit slot (data-s = slot index), and spaces, dots, dashes and other
// symbols drawn fixed in place. --scr-t (all slots) and --scr-g (words) let the CSS keep a
// multi-word term on one line when its cells stay big enough, else one word per line.
import { scrEsc } from './scrEsc.js';

export function slotsHtml(term, label) {
  let s = 0;
  const words = String(term).split(/\s+/).map(w => {
    const chars = [...w];
    const n = chars.filter(ch => /[\p{L}\p{N}]/u.test(ch)).length || 1;
    const cells = chars.map(ch => /[\p{L}\p{N}]/u.test(ch)
      ? `<button type="button" class="scr-slot" data-s="${s++}"></button>`
      : `<span class="scr-fix" aria-hidden="true">${scrEsc(ch)}</span>`).join('');
    return `<span class="scr-w" style="--scr-n:${n}">${cells}</span>`;
  });
  return `<div class="scr-slots" role="group" aria-label="${scrEsc(label)}" style="--scr-t:${Math.max(1, s)};--scr-g:${words.length}">${words.join('')}</div>`;
}
