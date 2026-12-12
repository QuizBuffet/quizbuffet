// The full review of one finished section, task by task, with each item's teaching text.
import { esc } from './esc.js';
import { TASK_LABELS } from './config.js';
import { scriptHTML } from './scriptHTML.js';
import { reviewMcq } from './reviewMcq.js';
import { reviewCompleteWords } from './reviewCompleteWords.js';
import { reviewBuildSentence } from './reviewBuildSentence.js';
import { reviewWriting } from './reviewWriting.js';
import { reviewSpeaking } from './reviewSpeaking.js';

export function reviewSection(ctx, name) {
  const a = ctx.state.sections[name].answers || {};
  return ctx.data[name].tasks.map(t => {
    let body;
    if (t.type === 'complete-words') body = reviewCompleteWords(t, a);
    else if (t.type === 'read-daily-life' || t.type === 'academic-passage') {
      const text = t.type === 'academic-passage'
        ? String(t.passage).split(/\n\n+/).map(p => `<p>${esc(p)}</p>`).join('')
        : `<div class="toefl-doc">${esc(t.body)}</div>`;
      body = `<details class="toefl-rv-source"><summary>Show the text</summary>${text}</details>${t.questions.map(q => reviewMcq(q, a[q.id])).join('')}`;
    } else if (t.audio) {
      const qs = t.type === 'choose-response'
        ? reviewMcq({ text: 'Choose the best response.', options: t.options }, a[t.id], t.correct, t.explanations)
        : t.questions.map(q => reviewMcq(q, a[q.id])).join('');
      body = `<div class="toefl-rv-source"><p class="toefl-rv-label">What you heard <button type="button" class="toefl-link-btn" data-replay="${esc(t.id)}">Play it again</button></p>${scriptHTML(t)}</div>${qs}`;
    } else if (t.type === 'build-sentence') body = reviewBuildSentence(t, a[t.id]);
    else if (t.type === 'email' || t.type === 'academic-discussion') body = reviewWriting(t, a[t.id]);
    else if (t.type === 'listen-repeat' || t.type === 'interview') body = reviewSpeaking(t);
    else return '';
    const sub = t.title || t.setting || t.scenario || '';
    return `<article class="toefl-rv-task"><h3 class="toefl-rv-h">${TASK_LABELS[t.type]}${sub ? `<span class="toefl-rv-sub"> · ${esc(sub)}</span>` : ''}</h3>${body}</article>`;
  }).join('');
}
