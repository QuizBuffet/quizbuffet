// Renders start/continue/retake/reset buttons: navigates to quiz route with correct session state set
import { navigate, refresh } from '../../router/hashRouter.js';
import { resetDomain } from '../../storage/resetDomain.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { getFlaggedQuestions } from '../../storage/getFlaggedQuestions.js';
import { t } from '../../i18n/t.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';

export function renderDomainActions(storageKey, prog, questions, quizUrl) {
  const el = document.getElementById('domain-actions');
  if (!el) return;

  const correct   = prog.correct;
  const failed    = prog.failed;
  const totalCount = questions.length;
  const notStarted = correct.length === 0 && failed.length === 0 && !prog.completed;

  let html = '';
  if (notStarted) {
    html = `<a href="${quizUrl}" class="domain-action-btn domain-action-primary mode-start">${t('domain.startQuiz')}</a>`;
  } else if (prog.completed) {
    html = `
      <button class="domain-action-btn domain-action-primary mode-start" id="retake-all-btn" aria-label="${t('domain.retakeAllAria', { count: totalCount })}">${t('domain.retakeAll', { count: totalCount })}</button>
      <button class="domain-action-btn domain-action-danger" id="start-fresh-btn" aria-label="${t('domain.startFreshAria')}">${t('domain.startFresh')}</button>`;
  } else {
    html = `<a href="${quizUrl}" class="domain-action-btn domain-action-primary mode-start" id="continue-btn">${t('domain.continue')}</a>`;
    if (failed.length)   html += `<button class="domain-action-btn" id="retake-failed-btn" aria-label="${t('domain.retakeFailedAria', { count: failed.length })}">${t('domain.retakeFailed', { count: failed.length })}</button>`;
    if (correct.length)  html += `<button class="domain-action-btn" id="retake-passed-btn" aria-label="${t('domain.retakePassedAria', { count: correct.length })}">${t('domain.retakePassed', { count: correct.length })}</button>`;
    html += `<button class="domain-action-btn domain-action-danger" id="start-fresh-btn" aria-label="${t('domain.startFreshAria')}">${t('domain.startFresh')}</button>`;
  }

  const flagged = getFlaggedQuestions(storageKey);
  const flaggedInDomain = flagged.filter(id => questions.some(q => q.id === id));
  if (flaggedInDomain.length) {
    html += `<button class="domain-action-btn domain-action-flag" id="review-flagged-btn">${t('domain.reviewFlagged', { count: flaggedInDomain.length })}</button>`;
  }

  el.innerHTML = `<div class="domain-actions-row">${html}</div>`;

  // The primary button is this page's Start (plain practice): report it like any mode choice.
  el.querySelector('.mode-start')?.addEventListener('click', () =>
    trackEvent('mode_selected', { ...splitStorageKey(storageKey), mode: 'practice' }));

  function clearSession() {
    sessionStorage.removeItem(`qbs_${storageKey}_idx`);
    sessionStorage.removeItem(`qbs_${storageKey}_failed`);
    sessionStorage.removeItem(`qbs_${storageKey}_screen`);
    sessionStorage.removeItem(`qbs_${storageKey}_session_ids`);
    sessionStorage.removeItem(`qbs_${storageKey}_wrong`);
    sessionStorage.removeItem(`qbs_${storageKey}_retake`);
    sessionStorage.removeItem(`qbs_${storageKey}_sq`);
  }

  function startRetake(ids) {
    clearSession();
    // Remove completed flag but keep answer history
    const { answers } = getDomainProgress(storageKey);
    if (prog.completed) localStorage.setItem(`qb_${storageKey}`, JSON.stringify({ answers, completed: false }));
    sessionStorage.setItem(`qbs_${storageKey}`, JSON.stringify(ids));
    sessionStorage.setItem(`qbs_${storageKey}_retake`, '1');
    navigate(quizUrl);
  }

  document.getElementById('continue-btn')?.addEventListener('click', () => {
    // Clear results screen state so quiz resumes next batch, not old results
    sessionStorage.removeItem(`qbs_${storageKey}_screen`);
    sessionStorage.removeItem(`qbs_${storageKey}_session_ids`);
    sessionStorage.removeItem(`qbs_${storageKey}_failed`);
    sessionStorage.removeItem(`qbs_${storageKey}_wrong`);
    sessionStorage.removeItem(`qbs_${storageKey}_retake`);
  });

  document.getElementById('retake-all-btn')?.addEventListener('click', () =>
    startRetake(questions.map(q => q.id))
  );

  document.getElementById('retake-failed-btn')?.addEventListener('click', () =>
    startRetake(failed.map(String))
  );

  document.getElementById('retake-passed-btn')?.addEventListener('click', () =>
    startRetake(correct.map(String))
  );

  document.getElementById('review-flagged-btn')?.addEventListener('click', () =>
    startRetake(flaggedInDomain.map(String))
  );

  document.getElementById('start-fresh-btn')?.addEventListener('click', () => {
    if (!confirm(t('domain.resetConfirm'))) return;
    resetDomain(storageKey);
    refresh();
  });
}
