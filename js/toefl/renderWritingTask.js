// Write an Email and Write for an Academic Discussion: the prompt, a text box with a live word
// count, and the task's own countdown (inside the section clock). When the task time ends the box
// locks; the response stays saved. The model answer and checklist come in the review.
import { esc } from './esc.js';
import { countdown } from './countdown.js';
import { wordCount } from './wordCount.js';

export function renderWritingTask(ctx, name, scr, el) {
  const t = scr.task, st = ctx.state.sections[name];
  if (!st.taskEnds[t.id]) {
    st.taskEnds[t.id] = Math.min(Date.now() + (t.minutes || 10) * 60000, st.endsAt);
    ctx.save();
  }
  const prompt = t.type === 'email'
    ? `<p class="toefl-kind">Write an Email · ${t.minutes} minutes</p>
       <p>${esc(t.scenario)}</p>
       <p>In your email:</p>
       <ul class="toefl-points">${(t.points || []).map(p => `<li>${esc(p)}</li>`).join('')}</ul>
       <p class="toefl-mailhead"><b>To:</b> ${esc(t.to)}<br><b>Subject:</b> ${esc(t.subject)}</p>`
    : `<p class="toefl-kind">Write for an Academic Discussion · ${t.minutes} minutes</p>
       <p class="toefl-help">Your professor has posted a question for the class. Write a post that answers it and adds something new to what your classmates said. Aim for at least 100 words.</p>
       <div class="toefl-post toefl-post-prof"><b>${esc(t.professor.name)}</b><p>${esc(t.professor.text)}</p></div>
       ${(t.posts || []).map(p => `<div class="toefl-post"><b>${esc(p.name)}</b><p>${esc(p.text)}</p></div>`).join('')}`;
  el.innerHTML = `${prompt}
    <div class="toefl-write-bar"><span class="toefl-wc" aria-live="polite"></span><span>Task time left <span class="toefl-clock toefl-task-clock"></span></span></div>
    <textarea class="toefl-textarea" rows="12" aria-label="Your response" spellcheck="false"></textarea>
    <p class="toefl-note toefl-timeup" hidden>Time is up for this task. Your response is saved. Tap Next.</p>`;
  const box = el.querySelector('.toefl-textarea');
  const wc = el.querySelector('.toefl-wc');
  const count = () => { const n = wordCount(box.value); wc.textContent = `${n} word${n === 1 ? '' : 's'}`; };
  box.value = st.answers[t.id] || '';
  count();
  box.addEventListener('input', () => { st.answers[t.id] = box.value; ctx.save(); count(); });
  countdown(el.querySelector('.toefl-task-clock'), st.taskEnds[t.id], () => {
    box.readOnly = true;
    el.querySelector('.toefl-timeup').hidden = false;
  });
}
