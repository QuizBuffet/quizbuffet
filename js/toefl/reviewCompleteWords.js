// Review of a Complete the Words passage: each gap shows what you typed against the missing
// letters, then the note on the reading pattern the passage tests.
import { esc } from './esc.js';
import { parseGaps } from './parseGaps.js';
import { gapRight } from './gapRight.js';

export function reviewCompleteWords(t, answers) {
  let k = 0, ok = 0;
  const parts = parseGaps(t.text);
  const html = parts.map((p, i) => {
    if (i % 2 === 0) return esc(p);
    const given = String(answers[`${t.id}:${k++}`] || '').trim();
    if (gapRight(given, p)) { ok++; return `<span class="toefl-g-ok">${esc(p)}</span>`; }
    return `${given ? `<s class="toefl-g-bad" title="Your letters">${esc(given)}</s>` : '<span class="toefl-g-bad">(blank)</span>'}<span class="toefl-g-key">${esc(p)}</span>`;
  }).join('');
  const total = (parts.length - 1) / 2;
  return `
    <div class="toefl-rv ${ok === total ? 'toefl-rv-right' : 'toefl-rv-wrong'}">
      <p class="toefl-rv-q"><span class="toefl-rv-mark">${ok} of ${total} words right</span>${t.topic ? ` ${esc(t.topic)}` : ''}</p>
      <p class="toefl-passage">${html}</p>
      <p class="toefl-rv-key-legend"><span class="toefl-g-ok">green</span> right · <s class="toefl-g-bad">struck</s> your letters · <span class="toefl-g-key">blue</span> the missing letters</p>
      ${t.note ? `<p class="toefl-rv-why"><b>What this passage tests.</b> ${esc(t.note)}</p>` : ''}
    </div>`;
}
