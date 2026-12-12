// Complete the Words: the passage with a small box after each word's shown letters. Typing the
// last letter of a gap moves to the next gap.
import { esc } from './esc.js';
import { parseGaps } from './parseGaps.js';

export function renderCompleteWords(ctx, name, scr, el) {
  const t = scr.task, st = ctx.state.sections[name];
  let k = 0;
  const html = parseGaps(t.text).map((p, i) => {
    if (i % 2 === 0) return esc(p);
    const n = k++;
    return `<input class="toefl-gap" type="text" data-k="${n}" maxlength="${p.length}" style="width:${p.length + 1.6}ch"`
      + ` autocomplete="off" autocapitalize="off" autocorrect="off" spellcheck="false"`
      + ` aria-label="Gap ${n + 1}, ${p.length} missing letter${p.length > 1 ? 's' : ''}" value="${esc(st.answers[`${t.id}:${n}`] || '')}">`;
  }).join('');
  el.innerHTML = `
    <p class="toefl-kind">Complete the Words${t.topic ? ` · ${esc(t.topic)}` : ''}</p>
    <p class="toefl-help">Type the missing letters to finish each word. The box size shows how many letters are missing.</p>
    <p class="toefl-passage toefl-gaps">${html}</p>`;
  const gaps = [...el.querySelectorAll('.toefl-gap')];
  gaps.forEach((g, i) => g.addEventListener('input', () => {
    st.answers[`${t.id}:${g.dataset.k}`] = g.value;
    ctx.save();
    if (g.value.length >= g.maxLength && gaps[i + 1]) gaps[i + 1].focus();
  }));
}
