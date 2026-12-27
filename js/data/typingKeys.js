// Keyboards for the typing section's guide: rows of [key, shifted key, finger].
// Fingers: lp, lr, lm, li (left little, ring, middle, index), ri, rm, rr, rp (right), th (thumb).
// TYPING_ROWS / TYPING_HOME are US QWERTY. TYPING_LAYOUTS holds every layout the visitor can pick:
// `home` the keys the fingers rest on, `alt` the characters typed with AltGr (character -> the
// key's unshifted character), `both` when a key face shows its shifted character too (AZERTY:
// digits and the period need Shift), `dead` the accented letters typed with a dead key first
// (letter -> dead key character + base letter; French books use them). AZERTY is the French (France) PC layout; a Mac prints a few
// symbols on other keys, the letters are the same.
export const TYPING_ROWS = [
  [['`', '~', 'lp'], ['1', '!', 'lp'], ['2', '@', 'lr'], ['3', '#', 'lm'], ['4', '$', 'li'], ['5', '%', 'li'], ['6', '^', 'ri'], ['7', '&', 'ri'], ['8', '*', 'rm'], ['9', '(', 'rr'], ['0', ')', 'rp'], ['-', '_', 'rp'], ['=', '+', 'rp']],
  [['q', 'Q', 'lp'], ['w', 'W', 'lr'], ['e', 'E', 'lm'], ['r', 'R', 'li'], ['t', 'T', 'li'], ['y', 'Y', 'ri'], ['u', 'U', 'ri'], ['i', 'I', 'rm'], ['o', 'O', 'rr'], ['p', 'P', 'rp'], ['[', '{', 'rp'], [']', '}', 'rp'], ['\\', '|', 'rp']],
  [['a', 'A', 'lp'], ['s', 'S', 'lr'], ['d', 'D', 'lm'], ['f', 'F', 'li'], ['g', 'G', 'li'], ['h', 'H', 'ri'], ['j', 'J', 'ri'], ['k', 'K', 'rm'], ['l', 'L', 'rr'], [';', ':', 'rp'], ["'", '"', 'rp']],
  [['z', 'Z', 'lp'], ['x', 'X', 'lr'], ['c', 'C', 'lm'], ['v', 'V', 'li'], ['b', 'B', 'li'], ['n', 'N', 'ri'], ['m', 'M', 'ri'], [',', '<', 'rm'], ['.', '>', 'rr'], ['/', '?', 'rp']],
];
export const TYPING_HOME = 'asdfjkl;';
const AZERTY_ROWS = [
  [['\u00b2', '', 'lp'], ['&', '1', 'lp'], ['\u00e9', '2', 'lr'], ['"', '3', 'lm'], ["'", '4', 'li'], ['(', '5', 'li'], ['-', '6', 'ri'], ['\u00e8', '7', 'ri'], ['_', '8', 'rm'], ['\u00e7', '9', 'rr'], ['\u00e0', '0', 'rp'], [')', '\u00b0', 'rp'], ['=', '+', 'rp']],
  [['a', 'A', 'lp'], ['z', 'Z', 'lr'], ['e', 'E', 'lm'], ['r', 'R', 'li'], ['t', 'T', 'li'], ['y', 'Y', 'ri'], ['u', 'U', 'ri'], ['i', 'I', 'rm'], ['o', 'O', 'rr'], ['p', 'P', 'rp'], ['^', '\u00a8', 'rp'], ['$', '\u00a3', 'rp']],
  [['q', 'Q', 'lp'], ['s', 'S', 'lr'], ['d', 'D', 'lm'], ['f', 'F', 'li'], ['g', 'G', 'li'], ['h', 'H', 'ri'], ['j', 'J', 'ri'], ['k', 'K', 'rm'], ['l', 'L', 'rr'], ['m', 'M', 'rp'], ['\u00f9', '%', 'rp'], ['*', '\u00b5', 'rp']],
  [['<', '>', 'lp'], ['w', 'W', 'lp'], ['x', 'X', 'lr'], ['c', 'C', 'lm'], ['v', 'V', 'li'], ['b', 'B', 'li'], ['n', 'N', 'ri'], [',', '?', 'ri'], [';', '.', 'rm'], [':', '/', 'rr'], ['!', '\u00a7', 'rp']],
];
export const TYPING_LAYOUTS = {
  qwerty: { rows: TYPING_ROWS, home: TYPING_HOME, alt: {}, dead: {}, both: false },
  azerty: { rows: AZERTY_ROWS, home: 'qsdfjklm', alt: { '~': '\u00e9', '#': '"', '{': "'", '[': '(', '|': '-', '`': '\u00e8', '\\': '_', '@': '\u00e0', ']': ')', '}': '=' },
    dead: { '\u00e2': '^a', '\u00ea': '^e', '\u00ee': '^i', '\u00f4': '^o', '\u00fb': '^u', '\u00e4': '\u00a8a', '\u00eb': '\u00a8e', '\u00ef': '\u00a8i', '\u00f6': '\u00a8o', '\u00fc': '\u00a8u' }, both: true },
};
export const TYPING_KBS = Object.keys(TYPING_LAYOUTS);
export const TYPING_FINGERS = ['lp', 'lr', 'lm', 'li', 'ri', 'rm', 'rr', 'rp'];
// Legends printed on the wide keys (key names, not sentences).
export const TYPING_LEGENDS = { shift: 'Shift', enter: 'Enter', space: 'Space', altgr: 'AltGr' };
