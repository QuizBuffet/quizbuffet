// Reads one result code made by encodeResultCode.js. Returns { hash, total, score, minutes, res,
// name } or null when the code is cut short, mistyped or edited (checksum, score and bits disagree).
import { base32Decode } from './base32Decode.js';
import { seededRandom } from '../daily/seededRandom.js';
import { fnv32 } from './fnv32.js';

export function decodeResultCode(code) {
  const raw = base32Decode(String(code).replace(/^QB/i, ''));
  if (!raw || raw.length < 11) return null;
  const rand = seededRandom(`qbclass${raw[0]}`);
  const b = raw.slice(1).map(x => x ^ Math.floor(rand() * 256));
  if (b[0] !== 1) return null;
  const total = b[5], score = b[6], minutes = b[7];
  const maskLen = Math.ceil(total / 8);
  const end = b.length - 2;
  if (!total || total > 50 || score > total || 8 + maskLen > end) return null;
  const sum = fnv32([...b.slice(0, end), 81, 66]);
  if (b[end] !== (sum >>> 8 & 255) || b[end + 1] !== (sum & 255)) return null;
  const res = [];
  for (let i = 0; i < total; i++) res.push(b[8 + (i >> 3)] & (128 >> (i & 7)) ? 1 : 0);
  if (res.filter(Boolean).length !== score) return null;
  let name = '';
  try { name = new TextDecoder('utf-8', { fatal: true }).decode(new Uint8Array(b.slice(8 + maskLen, end))); } catch (_) { return null; }
  return { hash: ((b[1] << 24) | (b[2] << 16) | (b[3] << 8) | b[4]) >>> 0, total, score, minutes, res, name };
}
