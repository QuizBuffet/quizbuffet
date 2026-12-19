// Game over: the streak, the honest tally (misses saved by hearts, lifelines used), the
// records kept apart (clean and with help), Beat your record, the share line, and the question
// that ended the run with its explanation and where to review it.
import { finishRun } from './finishRun.js';
import { newRun } from './newRun.js';
import { saveRun } from './saveRun.js';
import { getSuddenBest } from '../../../storage/getSuddenBest.js';
import { renderWhatsappShare } from '../../../components/share/renderWhatsappShare.js';
import { questionRefAttr } from '../../../components/copyCredit/questionRefAttr.js';
import { reportQuestionHtml } from '../../../components/reportQuestion/reportQuestionHtml.js';
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { modeLaunchUrl } from '../../../utils/modeLaunchUrl.js';
import { splitStorageKey } from '../../../analytics/splitStorageKey.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function renderSdOver(ctx) {
  const { run } = ctx;
  const { clean, newRecord } = finishRun(run);
  const best = getSuddenBest(run.scope);
  const vars = { count: run.streak, n: fmtNum(run.streak), name: ctx.name };
  const tally = clean ? `<p class="sd-line">${t('sd.clean')}</p>`
    : `<p class="sd-line">${t('sd.saved', { count: run.saved })} ${t('sd.used', { count: run.used })}</p>`;
  const record = newRecord ? `<p class="sd-record">${t(clean ? 'sd.newClean' : 'sd.newHelp')}</p>` : '';
  const again = best.clean || best.help ? t('sd.beat') : t('sd.again');

  document.getElementById('quiz-meta').textContent = t('sd.overTitle', { name: ctx.name });
  document.getElementById('question-timer').textContent = '';
  document.getElementById('answers').innerHTML = '';
  document.getElementById('question').innerHTML = `<div class="sd-over">
    <p class="sd-score">${t('sd.score', vars)}</p>
    ${tally}${record}
    <p class="sd-line">${t('sd.bests', { clean: fmtNum(best.clean), help: fmtNum(best.help) })}</p>
    <button type="button" class="next-btn" id="sd-again">${again}</button>
    <a href="${ctx.backLink}" class="next-btn sd-back">${t('common.back')}</a>
    <div id="share-whatsapp"></div>
  </div>`;

  const q = ctx.byKey[run.end?.k];
  const exp = document.getElementById('explanation');
  exp.innerHTML = '';
  if (q) {
    const ref = questionRefAttr(q);
    const { cert, domain } = splitStorageKey(q._storageKey);
    const chosen = q.answers.find(a => a.id === run.end.chosen);
    const items = q.answers.map(a => `<div class="explanation-item">
        <span class="${a.id === q.correct ? 'explanation-correct' : 'explanation-wrong'}">${a.id === q.correct ? '✓' : '✗'} ${a.id.toUpperCase()}. ${formatQuizText(a.text)}</span>
        <small>${formatQuizText(q.explanations[a.id])}</small>
      </div>`).join('');
    const domainLink = `<a href="/${cert}/${domain}/">${q._domainName || domain}</a>`;
    exp.innerHTML = `<h2 class="sd-ended">${t('sd.endedBy')}</h2>
      <p class="question-text"${ref}>${formatQuizText(q.text)}</p>
      <p class="sd-line">${chosen ? t('sd.yourAnswer', { letter: chosen.id.toUpperCase() }) : t('sd.noAnswer')}</p>
      <div class="explanation"${ref}>${items}</div>
      ${reportQuestionHtml(q)}
      <p class="sd-line">${t('sd.reviewNote', { domain: domainLink })}</p>`;
  }

  const { cert, domain } = splitStorageKey(run.scope);
  const link = `https://quizbuffet.com${modeLaunchUrl('sudden-death', cert, domain === '__mix__' ? null : domain)}&utm_source=whatsapp&utm_medium=social&utm_campaign=sudden_death`;
  renderWhatsappShare(document.getElementById('share-whatsapp'), 'sudden_death', cert, domain, null,
    t('sd.shareText', { ...vars, url: link }));

  document.getElementById('sd-again').addEventListener('click', () => {
    ctx.run = newRun(run.scope, run.timer, 'play');
    saveRun(ctx.run);
    ctx.next();
    window.scrollTo(0, 0);
  });
}
