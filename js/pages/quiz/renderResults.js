// Shows end-of-session results screen: saves screen state so re-entering the quiz route lands back here
import { refresh } from '../../router/hashRouter.js';
import { saveScreenState } from '../../state/saveScreenState.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { saveSessionHistory } from '../../storage/saveSessionHistory.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';
import { formatQuizText } from '../../utils/formatQuizText.js';
import { mountStudyNext } from '../../components/affiliates/mountStudyNext.js';
import { renderWhatsappShare } from '../../components/share/renderWhatsappShare.js';
import { t } from '../../i18n/t.js';
import { signImgHtml } from '../../components/signImg/signImgHtml.js';
import { questionRefAttr } from '../../components/copyCredit/questionRefAttr.js';
import { sessionQid } from '../../state/sessionQid.js';
import { finishSessionSlot } from '../../state/finishSessionSlot.js';

export function renderResults(queue, domainSlug, backLink = 'index.html', totalCount = 0) {
  const failedIds = new Set(JSON.parse(sessionStorage.getItem(`qbs_${domainSlug}_failed`) || '[]'));
  const passCount = queue.filter(q => !failedIds.has(sessionQid(q))).length;
  const failedList = [...failedIds];

  finishSessionSlot(domainSlug);
  saveScreenState(domainSlug, queue.map(sessionQid));
  saveSessionHistory(domainSlug, passCount, queue.length);
  const { cert, domain } = splitStorageKey(domainSlug);
  trackEvent('quiz_session_complete', {
    cert, domain: domain === '__mix__' ? 'mix' : domain,
    answered: queue.length, correct: passCount,
    score_pct: queue.length ? Math.round((passCount / queue.length) * 100) : 0,
  });

  const { correct } = getDomainProgress(domainSlug);
  const remaining = totalCount > 0 ? totalCount - correct.length : 0;

  const rows = queue.map(q => {
    const ok = !failedIds.has(sessionQid(q));
    const domainTag = q._domainName ? `<span class="result-domain">${q._domainName}</span>` : '';
    return `
      <div class="result-item"${questionRefAttr(q)}>
        <span class="${ok ? 'badge-pass' : 'badge-fail'}">${ok ? t('results.pass') : t('results.fail')}</span>
        ${signImgHtml(q, { cls: 'q-sign-xs' })}<span class="result-question">${domainTag}${formatQuizText(q.text)}</span>
      </div>`;
  }).join('');

  const passedList = queue.filter(q => !failedIds.has(sessionQid(q))).map(sessionQid);

  const continueBtn = remaining > 0
    ? `<button class="next-btn" id="continue-btn" style="margin-bottom:8px">${t('results.continue', { count: remaining })}</button>`
    : '';
  const retakeFailedBtn = failedList.length
    ? `<button class="next-btn" id="retake-failed-btn" style="margin-bottom:8px">${t('results.retakeFailed', { count: failedList.length })}</button>`
    : '';
  const retakePassedBtn = passedList.length
    ? `<button class="next-btn" id="retake-passed-btn" style="margin-bottom:8px">${t('results.retakePassed', { count: passedList.length })}</button>`
    : '';

  document.getElementById('question').innerHTML = `
    <p class="quiz-meta" style="margin-bottom:12px">${t('results.summary', { correct: passCount, wrong: failedList.length, total: queue.length })}</p>
    <div class="results-list">${rows}</div>
    ${continueBtn}
    ${retakeFailedBtn}
    ${retakePassedBtn}
    <a href="${backLink}" class="next-btn" style="text-align:center;text-decoration:none;display:block;margin-top:8px">${t('common.back')}</a>
    <div id="share-whatsapp"></div>
    <div id="study-next"></div>`;
  if (cert) mountStudyNext(document.getElementById('study-next'), cert);
  renderWhatsappShare(document.getElementById('share-whatsapp'), 'results', cert, domain, { correct: passCount, answered: queue.length });
  document.getElementById('answers').innerHTML = '';
  document.getElementById('explanation').innerHTML = '';

  function clearSession() {
    sessionStorage.removeItem(`qbs_${domainSlug}_idx`);
    sessionStorage.removeItem(`qbs_${domainSlug}_failed`);
    sessionStorage.removeItem(`qbs_${domainSlug}_screen`);
    sessionStorage.removeItem(`qbs_${domainSlug}_session_ids`);
    sessionStorage.removeItem(`qbs_${domainSlug}_wrong`);
    sessionStorage.removeItem(`qbs_${domainSlug}_retake`);
    sessionStorage.removeItem(`qbs_${domainSlug}_sq`);
  }

  if (remaining > 0) {
    document.getElementById('continue-btn').addEventListener('click', () => {
      // Keep order + idx so the next batch continues from where we left off
      sessionStorage.removeItem(`qbs_${domainSlug}_failed`);
      sessionStorage.removeItem(`qbs_${domainSlug}_screen`);
      sessionStorage.removeItem(`qbs_${domainSlug}_session_ids`);
      sessionStorage.removeItem(`qbs_${domainSlug}_wrong`);
      sessionStorage.removeItem(`qbs_${domainSlug}_retake`);
      refresh();
    });
  }

  if (failedList.length) {
    document.getElementById('retake-failed-btn').addEventListener('click', () => {
      clearSession();
      sessionStorage.setItem(`qbs_${domainSlug}`, JSON.stringify(failedList));
      sessionStorage.setItem(`qbs_${domainSlug}_retake`, '1');
      refresh();
    });
  }

  if (passedList.length) {
    document.getElementById('retake-passed-btn').addEventListener('click', () => {
      clearSession();
      sessionStorage.setItem(`qbs_${domainSlug}`, JSON.stringify(passedList));
      sessionStorage.setItem(`qbs_${domainSlug}_retake`, '1');
      refresh();
    });
  }
}
