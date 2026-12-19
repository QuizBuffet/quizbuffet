// The quiz ID shown to people: 6 base32 characters from the quiz hash (its top 30 bits).
import { B32 } from './base32Encode.js';

export function quizIdText(hash) {
  let out = '';
  for (let i = 0; i < 6; i++) out += B32[(hash >>> (27 - i * 5)) & 31];
  return out;
}
