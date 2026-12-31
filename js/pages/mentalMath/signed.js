// A number with thousands commas and the math minus sign (U+2212): -1200 is "\u22121,200".
export const signed = n => (n < 0 ? '\u2212' : '') + Math.abs(n).toLocaleString('en-US');
