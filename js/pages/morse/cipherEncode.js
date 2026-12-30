// Enciphers a lower-case word (a to z) and returns it in capitals: caesar (each letter moved key
// places forward), atbash (A and Z swap, B and Y, and so on), rail (written in a zigzag on key
// rails and read rail by rail) or vigenere (each letter moved forward by the matching letter of
// the keyword key, A = 0).
const A = 97;
const shift = (c, n) => String.fromCharCode(((c.charCodeAt(0) - A + n) % 26 + 26) % 26 + A);

export function cipherEncode(type, key, word) {
  const w = [...word];
  let out;
  if (type === 'caesar') out = w.map(c => shift(c, key));
  else if (type === 'atbash') out = w.map(c => String.fromCharCode(25 - (c.charCodeAt(0) - A) + A));
  else if (type === 'vigenere') out = w.map((c, i) => shift(c, key.toLowerCase().charCodeAt(i % key.length) - A));
  else {
    const rails = Array.from({ length: key }, () => []);
    let r = 0, d = 1;
    for (const c of w) {
      rails[r].push(c);
      if (key > 1) { if (r === 0) d = 1; else if (r === key - 1) d = -1; r += d; }
    }
    out = rails.flat();
  }
  return out.join('').toUpperCase();
}
