// Shows completed domain summary with retake-failed option, separate from renderResults because completed domains bypass session state
import { refresh } from '../../router/hashRouter.js';
import { resetDomain } from '../../storage/resetDomain.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { mountStudyNext } from '../../components/affiliates/mountStudyNext.js';
import { formatQuizText } from '../../utils/formatQuizText.js';
import { renderWhatsappShare } from '../../components/share/renderWhatsappShare.js';
import { t } from '../../i18n/t.js';
import { signImgHtml } from '../../components/signImg/signImgHtml.js';
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';

export function renderDomainComplete(questions, failedIds, domainSlug, backLink = 'index.html', certMeta = null) {
  const failedSet  = new Set(failedIds);
  const passedIds  = questions.filter(q => !failedSet.has(q.id)).map(q => q.id);
  const passCount  = passedIds.length;

  const rows = questions.map(q => {
    const ok = !failedSet.has(q.id);
    return `
      <div class="result-item"${questionRefAttr(q)}>
        <span class="${ok ? 'badge-pass' : 'badge-fail'}">${ok ? t('results.pass') : t('results.fail')}</span>
        ${signImgHtml(q, { cls: 'q-sign-xs' })}<span class="result-question">${formatQuizText(q.text)}</span>
      </div>`;
  }).join('');

  const retakeFailedBtn = failedIds.length
    ? `<button class="next-btn" id="retake-failed-btn" style="margin-bottom:8px">${t('results.retakeFailed', { count: failedIds.length })}</button>`
    : '';
  const retakePassedBtn = passedIds.length
    ? `<button class="next-btn" id="retake-passed-btn" style="margin-bottom:8px">${t('results.retakePassed', { count: passedIds.length })}</button>`
    : '';

  document.getElementById('question').innerHTML = `
    <p class="quiz-meta" style="margin-bottom:12px">${t('results.completeSummary', { correct: passCount, wrong: failedIds.length, total: questions.length })}</p>
    <div class="results-list">${rows}</div>
    ${retakeFailedBtn}
    ${retakePassedBtn}
    <button class="next-btn" id="start-fresh" style="margin-top:8px">${t('results.startFresh')}</button>
    <a href="${backLink}" class="next-btn" style="text-align:center;text-decoration:none;display:block;margin-top:8px">${t('common.back')}</a>
    <div id="share-whatsapp"></div>
    <div id="study-next"></div>`;
  if (certMeta) mountStudyNext(document.getElementById('study-next'), certMeta.slug);
  if (certMeta) renderWhatsappShare(document.getElementById('share-whatsapp'), 'results', certMeta.slug, domainSlug.slice(certMeta.slug.length + 2), { correct: passCount, answered: questions.length });
  document.getElementById('answers').innerHTML = '';
  document.getElementById('explanation').innerHTML = '';

  function startRetake(ids) {
    // Remove completed flag but keep answer history so progress isn't lost
    const { answers } = getDomainProgress(domainSlug);
    localStorage.setItem(`qb_${domainSlug}`, JSON.stringify({ answers, completed: false }));
    sessionStorage.setItem(`qbs_${domainSlug}`, JSON.stringify(ids));
    sessionStorage.setItem(`qbs_${domainSlug}_retake`, '1');
    sessionStorage.removeItem(`qbs_${domainSlug}_idx`);
    sessionStorage.removeItem(`qbs_${domainSlug}_failed`);
    sessionStorage.removeItem(`qbs_${domainSlug}_screen`);
    sessionStorage.removeItem(`qbs_${domainSlug}_session_ids`);
    sessionStorage.removeItem(`qbs_${domainSlug}_wrong`);
    sessionStorage.removeItem(`qbs_${domainSlug}_sq`);
    refresh();
  }

  if (failedIds.length) {
    document.getElementById('retake-failed-btn').addEventListener('click', () => startRetake([...failedIds]));
  }

  if (passedIds.length) {
    document.getElementById('retake-passed-btn').addEventListener('click', () => startRetake(passedIds));
  }

  document.getElementById('start-fresh').addEventListener('click', () => {
    resetDomain(domainSlug);
    refresh();
  });
}
