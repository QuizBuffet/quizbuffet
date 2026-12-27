// The on-screen keyboard guide for a layout, each key tinted by the finger that types it
// (typ-f-p little, r ring, m middle, i index; legendHtml.js names them) (decorative, aria-hidden: the "Next key" line says
// the same in words). Keys carry data-k so paintRun can light the next key and the Shift or
// AltGr to hold. A layout with `both` prints a key's shifted character before its own when a
// book can ask for it (AZERTY digits and the period).
import { TYPING_LAYOUTS, TYPING_LEGENDS } from '../../data/typingKeys.js';
import { typEsc } from './typEsc.js';

const wide = (cls, k = '', label = '') => `<span class="typ-key typ-key-w ${cls}"${k ? ` data-k="${k}"` : ''}>${label}</span>`;

export function keyboardHtml(kb = 'qwerty') {
  const { rows, home: rest, both } = TYPING_LAYOUTS[kb];
  const face = ([low, up]) => (/[a-z]/.test(low) ? low.toUpperCase() : both && /^[!-~]$/.test(up) ? up + low : low);
  const key = k => `<span class="typ-key typ-f-${k[2][1]}${rest.includes(k[0]) ? ' typ-key-home' : ''}" data-k="${typEsc(k[0])}">${typEsc(face(k))}</span>`;
  const [nums, top, home, low] = rows.map(row => row.map(key).join(''));
  const altgr = Object.keys(TYPING_LAYOUTS[kb].alt).length ? wide('typ-kw-alt', 'altgr', TYPING_LEGENDS.altgr) : '';
  return `<div class="typ-kb typ-kb-${kb}" aria-hidden="true" translate="no">
      <div class="typ-kb-row">${nums}${wide('typ-kw-back')}</div>
      <div class="typ-kb-row">${wide('typ-kw-tab')}${top}</div>
      <div class="typ-kb-row">${wide('typ-kw-caps')}${home}${wide('typ-kw-enter', 'enter', TYPING_LEGENDS.enter)}</div>
      <div class="typ-kb-row">${wide('typ-kw-shl', 'shiftL', TYPING_LEGENDS.shift)}${low}${wide('typ-kw-shr', 'shiftR', TYPING_LEGENDS.shift)}</div>
      <div class="typ-kb-row typ-kb-space">${wide('typ-kw-space', 'space', TYPING_LEGENDS.space)}${altgr}</div>
    </div>`;
}
