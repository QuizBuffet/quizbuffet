// A student's result as one short code to send the teacher (no server): quiz hash, total, score,
// minutes used, one right/missed bit per question and the name, with a checksum, mixed with a
// keystream from a random first byte. Anyone could forge one with effort; a typo or a hand-edited
// score simply fails the checksum. Read back by decodeResultCode.js on /teachers/.
import { base32Encode } from './base32Encode.js';
import { seededRandom } from '../daily/seededRandom.js';
import { fnv32 } from './fnv32.js';

export function encodeResultCode({ hash, res, minutes, name }) {
  const total = res.length;
  const score = res.filter(Boolean).length;
  const mask = new Array(Math.ceil(total / 8)).fill(0);
  res.forEach((r, i) => { if (r) mask[i >> 3] |= 128 >> (i & 7); });
  const nameBytes = [...new TextEncoder().encode([...String(name)].slice(0, 24).join(''))].slice(0, 72);
  const body = [1, hash >>> 24, (hash >>> 16) & 255, (hash >>> 8) & 255, hash & 255,
    total, score, Math.min(255, Math.max(0, Math.round(minutes))), ...mask, ...nameBytes];
  const sum = fnv32([...body, 81, 66]);
  body.push(sum >>> 8 & 255, sum & 255);
  const nonce = Math.floor(Math.random() * 256);
  const rand = seededRandom(`qbclass${nonce}`);
  return `QB${base32Encode([nonce, ...body.map(b => b ^ Math.floor(rand() * 256))])}`;
}
