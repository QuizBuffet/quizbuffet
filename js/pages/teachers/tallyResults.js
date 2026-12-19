// Finds every result code in pasted text (whole WhatsApp messages are fine), reads each one and
// groups them by quiz: [{ hash, rows: [{ name, score, total, minutes, res }] }], plus how many
// codes could not be read. The same code pasted twice counts once.
import { decodeResultCode } from '../class/decodeResultCode.js';

export function tallyResults(text) {
  const codes = [...new Set((String(text).match(/\bQB[0-9A-Z]{14,}\b/gi) || []).map(c => c.toUpperCase()))];
  const quizzes = new Map();
  let bad = 0;
  for (const code of codes) {
    const r = decodeResultCode(code);
    if (!r) { bad++; continue; }
    if (!quizzes.has(r.hash)) quizzes.set(r.hash, { hash: r.hash, rows: [] });
    quizzes.get(r.hash).rows.push(r);
  }
  for (const q of quizzes.values()) q.rows.sort((a, b) => a.name.localeCompare(b.name));
  return { quizzes: [...quizzes.values()], bad, found: codes.length };
}
