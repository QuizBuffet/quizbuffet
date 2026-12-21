// "Practice all starred" (?starred=all on a mixed quiz URL): one practice session over the
// starred questions of every test on this device, on the normal practice engine
// (loadNextQuestion, handleAnswer, renderResults). Answers save to each question's own
// <cert>--<domain> progress exactly as the per-test "Practice starred" does; the session state
// lives under ALL_STARRED_KEY, and its ids carry the cert (_xq, sessionQid) since two tests can
// share a domain slug and an id. A reload resumes the saved order at its position; a link click
// (startAllStarred) clears it so the next visit starts from the current stars.
import { setMeta } from '../../../components/meta/setMeta.js';
import { loadQuizPool } from '../../../loader/loadQuizPool.js';
import { resolveStub } from '../../../loader/resolveStub.js';
import { fillQueue } from '../../../loader/fillQueue.js';
import { getAllStarred } from '../../../storage/getAllStarred.js';
import { getWrongAnswer } from '../../../state/getWrongAnswer.js';
import { clearWrongAnswer } from '../../../state/clearWrongAnswer.js';
import { sessionQid } from '../../../state/sessionQid.js';
import { showPendingExplanation } from '../showPendingExplanation.js';
import { renderResults } from '../renderResults.js';
import { loadNextQuestion } from '../loadNextQuestion.js';
import { mountStarButton } from '../../../components/starred/mountStarButton.js';
import { ALL_STARRED_KEY } from '../../../components/starred/allStarredKey.js';
import { certifications } from '../../../data/certifications/index.js';
import { t } from '../../../i18n/t.js';

export async function initStarredAll() {
  const key = ALL_STARRED_KEY;
  const backLink = '/progress/#starred';
  const name = t('star.allName');
  setMeta(name, t('star.allMetaDesc'), { noindex: true });

  // Every question that was ever part of this session (current stars plus the saved order's
  // tests), so a question unstarred mid-session still resumes and shows in the results.
  const saved = JSON.parse(sessionStorage.getItem(`qbs_${key}`) || 'null');
  const stars = getAllStarred();
  const certs = new Map(stars.map(s => [s.cert.slug, s.cert]));
  (saved || []).forEach(id => {
    const c = certifications.find(x => x.slug === String(id).split('--')[0]);
    if (c) certs.set(c.slug, c);
  });
  const pools = await Promise.all([...certs.values()].map(async c => (await loadQuizPool(c, null, true))
    .map(q => ({ ...q, _xq: true, _domainName: t('star.allTag', { test: c.code || c.name, domain: q._domainName || '' }) }))));
  const byQid = Object.fromEntries(pools.flat().map(q => [sessionQid(q), q]));

  const screen = sessionStorage.getItem(`qbs_${key}_screen`);
  if (screen === 'results') {
    document.getElementById('quiz-meta').textContent = t('quiz.sessionResults', { name });
    const ids = JSON.parse(sessionStorage.getItem(`qbs_${key}_session_ids`) || '[]');
    renderResults(await fillQueue(ids.map(id => byQid[id]).filter(Boolean)), key, backLink, 0);
    return;
  }

  let order = saved;
  if (!order) {
    order = stars.flatMap(s => s.keys.map(k => `${s.cert.slug}--${k}`)).filter(id => byQid[id]);
    for (let i = order.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [order[i], order[j]] = [order[j], order[i]];
    }
    sessionStorage.setItem(`qbs_${key}`, JSON.stringify(order));
  }
  const pos = parseInt(sessionStorage.getItem(`qbs_${key}_idx`) || '0');
  const kept = order.map(id => byQid[id]);
  const start = kept.slice(0, pos).filter(Boolean).length;
  const queue = kept.filter(Boolean);

  if (!queue.length) {
    document.getElementById('question').innerHTML = `<p style="padding:12px 0">${t('star.allNone')} <a href="${backLink}">${t('common.back')}</a></p>`;
    return;
  }

  const pending = getWrongAnswer(key);
  if (pending) {
    const wrongQ = await resolveStub(byQid[pending.questionId]);
    if (wrongQ) {
      showPendingExplanation(wrongQ, pending.chosen, () => {
        clearWrongAnswer(key);
        loadNextQuestion(queue, start, key, name, backLink, 0);
      }, pending.order, { why: true });
      mountStarButton(wrongQ, key);
      return;
    }
    clearWrongAnswer(key);
  }
  loadNextQuestion(queue, start, key, name, backLink, 0);
}
