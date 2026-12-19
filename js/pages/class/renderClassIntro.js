// Before a class quiz starts: the title, what it covers, the time limit and answer mode, the quiz
// ID, and the student's name (required: it goes into the result code for the teacher), then Start.
import { CLASS } from '../../data/classQuiz.js';
import { saveClassRun } from './saveClassRun.js';
import { classTestNames } from './classTestNames.js';
import { esc } from './esc.js';
import { t } from '../../i18n/t.js';

export function renderClassIntro(ctx) {
  const { spec, qs } = ctx;
  let name = '';
  try { name = localStorage.getItem('qb_class_name') || ''; } catch (_) {}
  const missing = spec.items.length - qs.length;
  document.getElementById('quiz-meta').textContent = t('teach.quizId', { id: ctx.id });
  document.getElementById('answers').innerHTML = '';
  document.getElementById('explanation').innerHTML = '';
  document.getElementById('question').innerHTML = `<div class="cls-intro">
    <h1 class="cls-h">${esc(ctx.title)}</h1>
    <p class="cls-line">${esc(t('teach.introCount', { count: qs.length, tests: classTestNames(ctx.certs) }))}</p>
    ${missing ? `<p class="cls-line">${t('teach.introMissing', { count: missing })}</p>` : ''}
    <p class="cls-line">${spec.minutes ? t('teach.introTime', { count: spec.minutes }) : t('teach.introNoTime')}</p>
    <p class="cls-line">${spec.endOnly ? t('teach.introEndOnly') : t('teach.introEach')}</p>
    <form class="cls-form" novalidate>
      <label class="cls-label" for="cls-name">${t('teach.nameLabel')}</label>
      <input id="cls-name" class="cls-input" maxlength="${CLASS.NAME_MAX}" autocomplete="name" value="${esc(name)}">
      <p class="cls-err" role="alert"></p>
      <button type="submit" class="next-btn">${t('teach.start')}</button>
    </form>
    <p class="cls-note">${t('teach.introSaved')}</p>
  </div>`;
  document.querySelector('.cls-form').addEventListener('submit', e => {
    e.preventDefault();
    const value = document.getElementById('cls-name').value.trim().slice(0, CLASS.NAME_MAX);
    if (!value) { document.querySelector('.cls-err').textContent = t('teach.nameNeeded'); document.getElementById('cls-name').focus(); return; }
    try { localStorage.setItem('qb_class_name', value); } catch (_) {}
    const start = Date.now();
    ctx.run = { res: [], chosen: [], pending: false, done: false, start, deadline: spec.minutes ? start + spec.minutes * 60000 : 0, name: value };
    saveClassRun(ctx.id, ctx.run);
    ctx.show();
  });
}
