// One cipher question: a word from MORSE.WORDS (not one in used), a key for the cipher (a shift of
// 1 to 25, 2 or 3 rails, a keyword of MORSE.VIG_KEYS), the enciphered capitals and the answer.
// A rail fence that leaves the word as it was is drawn again.
import { MORSE } from '../../data/morse.js';
import { cipherEncode } from './cipherEncode.js';

export function makeCipherQ(type, used = new Set(), rand = Math.random) {
  for (let k = 0; ; k++) {
    const word = MORSE.WORDS[Math.floor(rand() * MORSE.WORDS.length)];
    if (used.has(word) && k < 50) continue;
    const key = type === 'caesar' ? 1 + Math.floor(rand() * 25)
      : type === 'rail' ? 2 + Math.floor(rand() * 2)
        : type === 'vigenere' ? MORSE.VIG_KEYS[Math.floor(rand() * MORSE.VIG_KEYS.length)] : 0;
    const text = cipherEncode(type, key, word);
    if (text.toLowerCase() === word && k < 50) continue;
    return { kind: 'cipher', type, key, text, ans: word, id: `${type}-${key}-${word}` };
  }
}
