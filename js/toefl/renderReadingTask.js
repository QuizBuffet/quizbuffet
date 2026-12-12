// Read in Daily Life and Read an Academic Passage: the text beside its questions.
import { esc } from './esc.js';
import { TASK_LABELS } from './config.js';
import { renderMcqList } from './renderMcqList.js';

export function renderReadingTask(ctx, name, scr, el) {
  const t = scr.task, st = ctx.state.sections[name];
  const body = t.type === 'academic-passage'
    ? String(t.passage).split(/\n\n+/).map(p => `<p>${esc(p)}</p>`).join('')
    : `<div class="toefl-doc">${esc(t.body)}</div>`;
  el.innerHTML = `
    <p class="toefl-kind">${TASK_LABELS[t.type]}</p>
    <div class="toefl-split">
      <div class="toefl-text">${t.title ? `<h2 class="toefl-title">${esc(t.title)}</h2>` : ''}${body}</div>
      <div class="toefl-qs"></div>
    </div>`;
  renderMcqList(el.querySelector('.toefl-qs'), t.questions, st, ctx.save);
}
