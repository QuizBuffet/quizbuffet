// Review of one Build a Sentence item: your order, the correct sentence, and why it works.
import { esc } from './esc.js';
import { sentenceRight } from './sentenceRight.js';

export function reviewBuildSentence(t, placed) {
  const right = sentenceRight(t, placed);
  const say = words => {
    const body = words.join(' ');
    return `${t.lead ? `${t.lead} ${body}` : body.charAt(0).toUpperCase() + body.slice(1)}${t.end || ''}`;
  };
  const yours = placed && placed.length ? say(placed.map(i => t.chunks[i])) : '';
  return `
    <div class="toefl-rv ${right ? 'toefl-rv-right' : 'toefl-rv-wrong'}">
      <p class="toefl-rv-q"><span class="toefl-rv-mark">${right ? 'Correct' : yours ? 'Incorrect' : 'Not answered'}</span> ${esc(t.context)}</p>
      ${yours && !right ? `<p class="toefl-rv-line"><span class="toefl-tag">Your answer</span> <s class="toefl-g-bad">${esc(yours)}</s></p>` : ''}
      <p class="toefl-rv-line"><span class="toefl-tag toefl-tag-key">Right answer</span> ${esc(say(t.chunks))}</p>
      ${t.explanation ? `<p class="toefl-rv-why">${esc(t.explanation)}</p>` : ''}
    </div>`;
}
