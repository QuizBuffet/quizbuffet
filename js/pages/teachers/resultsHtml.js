// One quiz's results for the teacher: who sent a code, their score and minutes, the class
// average, and how many students missed each question (most missed first), linked to the
// question when the class link was made on this device.
import { getClassLinks } from './getClassLinks.js';
import { classQuestionLink } from './classQuestionLink.js';
import { quizIdText } from '../class/quizIdText.js';
import { esc } from '../class/esc.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { t } from '../../i18n/t.js';

const pct = (a, b) => fmtPct(b ? Math.round(a / b * 100) : 0);

export function resultsHtml(quiz) {
  const id = quizIdText(quiz.hash);
  const link = getClassLinks().find(l => l.id === id);
  const total = Math.max(...quiz.rows.map(r => r.total));
  const avg = quiz.rows.reduce((s, r) => s + r.score / r.total, 0) / quiz.rows.length;
  const missed = Array.from({ length: total }, (_, i) => [i, quiz.rows.filter(r => i < r.total && !r.res[i]).length])
    .sort((a, b) => b[1] - a[1] || a[0] - b[0]);
  return `<section class="tch-quiz">
    <h3 class="tch-step">${esc(link?.title || (link ? t('teach.untitled') : t('teach.quizId', { id })))}</h3>
    <p>${esc(t('teach.resSummary', { count: quiz.rows.length, avg: fmtPct(Math.round(avg * 100)), id }))}</p>
    <div class="tch-table-wrap"><table class="tch-table">
      <thead><tr><th scope="col">${t('teach.colName')}</th><th scope="col">${t('teach.colScore')}</th><th scope="col">${t('teach.colPct')}</th><th scope="col">${t('teach.colMinutes')}</th></tr></thead>
      <tbody>${quiz.rows.map(r => `<tr><td>${esc(r.name || '?')}</td><td>${r.score}/${r.total}</td><td>${pct(r.score, r.total)}</td><td>${r.minutes}</td></tr>`).join('')}</tbody>
    </table></div>
    <h4 class="tch-h4">${t('teach.missedTitle')}</h4>
    <ol class="tch-missed">${missed.map(([i, m]) => {
      const href = classQuestionLink(link?.url, i);
      const label = esc(t('teach.missedLine', { n: i + 1, count: m, total: quiz.rows.length }));
      return `<li>${href ? `<a href="${href}" target="_blank" rel="noopener">${label}</a>` : label}</li>`;
    }).join('')}</ol>
  </section>`;
}
