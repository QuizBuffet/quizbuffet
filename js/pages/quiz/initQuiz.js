// Entry point for the quiz route: resolves cert/domain from hash params, resumes session state
import { initKeyboard } from './initKeyboard.js';
import { renderAd } from '../../components/ad/renderAd.js';
import { setMeta } from '../../components/meta/setMeta.js';
import { setJsonLd } from '../../components/meta/setJsonLd.js';
import { loadDomain } from '../../loader/loadDomain.js';
import { loadQuizPool } from '../../loader/loadQuizPool.js';
import { resolveStub } from '../../loader/resolveStub.js';
import { fillQueue } from '../../loader/fillQueue.js';
import { getRouteParams } from '../../router/initRouter.js';
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { getSessionQueue } from '../../state/getSessionQueue.js';
import { getWrongAnswer } from '../../state/getWrongAnswer.js';
import { clearWrongAnswer } from '../../state/clearWrongAnswer.js';
import { showPendingExplanation } from './showPendingExplanation.js';
import { renderDomainComplete } from './renderDomainComplete.js';
import { renderResults } from './renderResults.js';
import { loadNextQuestion } from './loadNextQuestion.js';
import { certifications } from '../../data/certifications/index.js';
import { trackEvent } from '../../analytics/trackEvent.js';
import { t } from '../../i18n/t.js';
import { takeDeepLinkId } from '../../router/takeDeepLinkId.js';
import { pinQuestion } from '../../state/pinQuestion.js';
import { sessionQid } from '../../state/sessionQid.js';
import { pickSessionQuestion } from '../../state/pickSessionQuestion.js';
import { saveSessionSlot } from '../../state/saveSessionSlot.js';
import { resumeSessionSlot } from '../../state/resumeSessionSlot.js';
import { mountStarButton } from '../../components/starred/mountStarButton.js';

export async function init() {
  renderAd('ad-top');
  initKeyboard();

  const { cert: certSlug, domain: domainSlug } = getRouteParams();
  const limit = (() => { const s = localStorage.getItem('qb_session_size'); return s ? parseInt(s) : null; })();
  const storageKey = certSlug ? `${certSlug}--${domainSlug}` : domainSlug;
  const certMeta = certifications.find(c => c.slug === certSlug);

  if (!domainSlug) {
    document.getElementById('question').innerHTML = `<p>${t('quiz.noDomain')} <a href="/">${t('common.back')}</a></p>`;
    return;
  }

  // ?mode=sudden-death (body data-mode set by routeMode): its own engine, its own state.
  if (document.body.dataset.mode === 'sudden-death' && certMeta) {
    const { initSuddenDeath } = await import('./sudden/initSuddenDeath.js');
    await initSuddenDeath(certMeta, domainSlug);
    return;
  }

  // ?mode=flashcards: the questions as cards with a spaced-repetition schedule (./flash), own state.
  if (document.body.dataset.mode === 'flashcards' && certMeta) {
    const { initFlashcards } = await import('./flash/initFlashcards.js');
    await initFlashcards(certMeta, domainSlug);
    return;
  }

  // ?mode=word-scramble: unscramble the test's key terms from their definitions (./scramble), own state.
  if (document.body.dataset.mode === 'word-scramble' && certMeta) {
    const { initScramble } = await import('./scramble/initScramble.js');
    await initScramble(certMeta, domainSlug);
    return;
  }

  // ?mode=listen: the phone reads the questions aloud (js/pages/listen), no practice progress.
  if (document.body.dataset.mode === 'listen' && certMeta) {
    const { initListen } = await import('../listen/initListen.js');
    await initListen(certMeta, domainSlug);
    return;
  }

  // ?mode=daily on /<cert>/mix/: today's Daily Challenge for this test (js/pages/daily), own state.
  if (document.body.dataset.mode === 'daily' && certMeta && domainSlug === '__mix__') {
    const { initDailyQuiz } = await import('../daily/initDailyQuiz.js');
    await initDailyQuiz(certMeta);
    return;
  }

  // ?mode=social ("Make it social"; old ?mode=quiz-party links alias to it): the host phone runs a game.
  if (document.body.dataset.mode === 'social' && certMeta) {
    const { initPartyHost } = await import('../party/host/initPartyHost.js');
    await initPartyHost(certMeta, domainSlug, document.body.dataset.mode);
    return;
  }

  // ?starred=all on a mixed quiz URL: "Practice all starred", one practice session over the stars
  // of every test (./starred). Practice rules; its own session key, no quiz_start for this cert.
  if (domainSlug === '__mix__' && new URLSearchParams(location.search).get('starred') === 'all') {
    const { initStarredAll } = await import('./starred/initStarredAll.js');
    await initStarredAll();
    return;
  }

  // quiz_start: once per browser session per cert/domain, so reloads don't inflate it.
  const startedKey = `qb_ev_start_${storageKey}`;
  try {
    if (!sessionStorage.getItem(startedKey)) {
      sessionStorage.setItem(startedKey, '1');
      trackEvent('quiz_start', {
        cert: certSlug || '', domain: domainSlug === '__mix__' ? 'mix' : domainSlug,
        mode: domainSlug === '__mix__' ? 'mix' : 'domain', session_size: limit || 'all',
      });
    }
  } catch (_) {}

  // ── Mixed-domain mode ──────────────────────────────────────────────────────
  if (domainSlug === '__mix__') {
    const backLink = certSlug ? `/${certSlug}/` : '/';
    const mixName  = certMeta ? t('quiz.mixName', { name: certMeta.name }) : t('quiz.mixed');
    setMeta(mixName, t('quiz.mixMetaDesc', { name: certMeta?.name || '' }));
    // Stubs from the chunk index (js/loader): the order is built from ids alone, and only the
    // questions shown get downloaded, so the first one appears without fetching every domain.
    const allQ  = certMeta ? await loadQuizPool(certMeta, null, true) : [];
    for (let i = allQ.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [allQ[i], allQ[j]] = [allQ[j], allQ[i]];
    }
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Quiz',
          'name': t('quiz.mixLdName', { name: mixName }),
          'description': t('quiz.mixLdDesc', { name: certMeta?.name || '' }),
          'url': `https://quizbuffet.com/${certSlug}/mix/`,
          'numberOfQuestions': allQ.length,
          'educationalLevel': 'Professional',
          'provider': { '@type': 'EducationalOrganization', 'name': 'QuizBuffet', 'url': 'https://quizbuffet.com' },
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': 'https://quizbuffet.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': certMeta?.name, 'item': `https://quizbuffet.com/${certSlug}/` },
            { '@type': 'ListItem', 'position': 3, 'name': t('quiz.mixed'), 'item': `https://quizbuffet.com/${certSlug}/mix/` },
          ],
        },
      ],
    });
    // Keyed "<domain>#<id>" (sessionQid): ids repeat between domain files of some certs.
    const qMap  = Object.fromEntries(allQ.map(q => [sessionQid(q), q]));
    const pick  = id => pickSessionQuestion(qMap, allQ, id);

    // Re-show results screen if user navigates back to a finished session
    const screen = sessionStorage.getItem(`qbs_${storageKey}_screen`);
    if (screen === 'results') {
      document.getElementById('quiz-meta').textContent = t('quiz.sessionResults', { name: mixName });
      const sessionIds = JSON.parse(sessionStorage.getItem(`qbs_${storageKey}_session_ids`) || '[]');
      const sessionQueue = await fillQueue(sessionIds.map(pick).filter(Boolean));
      renderResults(sessionQueue, storageKey, backLink, 0);
      return;
    }

    // Pending explanation survives reload
    const pending = getWrongAnswer(storageKey);
    const savedOrder = JSON.parse(sessionStorage.getItem(`qbs_${storageKey}`) || 'null');
    const pos = parseInt(sessionStorage.getItem(`qbs_${storageKey}_idx`) || '0');
    // The saved order is this session (size already applied): resume it whole at the position
    // reached, so the count and the results cover the session, not just what is left of it.
    let queue, start = 0;
    if (savedOrder) {
      const kept = savedOrder.map(id => [id, pick(id)]);
      start = kept.slice(0, pos).filter(([, q]) => q).length;
      queue = kept.map(([, q]) => q).filter(Boolean);
    } else {
      queue = limit ? allQ.slice(0, limit) : allQ;
      sessionStorage.setItem(`qbs_${storageKey}`, JSON.stringify(queue.map(sessionQid)));
    }

    if (!queue.length) {
      document.getElementById('question').innerHTML = `<p style="padding:12px 0">${t('quiz.noQuestions')} <a href="${backLink}">${t('common.back')}</a></p>`;
      return;
    }

    if (pending) {
      const wrongQ = await resolveStub(pick(pending.questionId));
      if (wrongQ) {
        showPendingExplanation(wrongQ, pending.chosen, () => {
          clearWrongAnswer(storageKey);
          loadNextQuestion(queue, start, storageKey, mixName, backLink, 0);
        }, pending.order, { why: true });
        mountStarButton(wrongQ, storageKey);
        return;
      }
      clearWrongAnswer(storageKey);
    }

    loadNextQuestion(queue, start, storageKey, mixName, backLink, 0);
    return;
  }

  // ── Single-domain mode ─────────────────────────────────────────────────────
  const domainMeta = certMeta?.domains.find(d => d.slug === domainSlug);
  const domainName = domainMeta?.name || domainSlug;
  const backLink   = certSlug ? `/${certSlug}/${domainSlug}/` : '/';

  // Stubs for a chunked domain (js/loader): full questions load only when shown.
  const questions = certMeta ? await loadQuizPool(certMeta, domainSlug) : await loadDomain(certSlug, domainSlug, certMeta);

  if (!questions.length) {
    const subject = encodeURIComponent(t('quiz.reportMissingSubject', { cert: certSlug, domain: domainSlug }));
    const body    = encodeURIComponent(t('quiz.reportMissingBody', { cert: certSlug, domain: domainSlug }));
    document.getElementById('question').innerHTML =
      `<p style="padding:12px 0">${t('quiz.noQuestionsYet')}</p>
       <p style="padding:4px 0;font-size:15px"><a href="${backLink}">${t('common.back')}</a> &nbsp;·&nbsp; <a href="mailto:artivicolab@gmail.com?subject=${subject}&body=${body}">${t('quiz.reportMissing')}</a></p>`;
    return;
  }

  if (domainMeta) {
    const vars = { domain: domainMeta.name, name: certMeta?.name, code: certMeta?.code, count: questions.length };
    setMeta(t('quiz.metaTitle', vars), t('quiz.metaDesc', vars));
    setJsonLd({
      '@context': 'https://schema.org',
      '@graph': [
        {
          '@type': 'Quiz',
          'name': t('quiz.ldName', vars),
          'description': t('quiz.ldDesc', vars),
          'url': `https://quizbuffet.com/${certSlug}/${domainSlug}/quiz/`,
          'numberOfQuestions': questions.length,
          'educationalLevel': 'Professional',
          'teaches': domainMeta.name,
          'provider': { '@type': 'EducationalOrganization', 'name': 'QuizBuffet', 'url': 'https://quizbuffet.com' },
          'offers': { '@type': 'Offer', 'price': '0', 'priceCurrency': 'USD', 'availability': 'https://schema.org/InStock' },
        },
        {
          '@type': 'BreadcrumbList',
          'itemListElement': [
            { '@type': 'ListItem', 'position': 1, 'name': t('common.home'), 'item': 'https://quizbuffet.com/' },
            { '@type': 'ListItem', 'position': 2, 'name': certMeta?.name, 'item': `https://quizbuffet.com/${certSlug}/` },
            { '@type': 'ListItem', 'position': 3, 'name': domainMeta.name, 'item': `https://quizbuffet.com/${certSlug}/${domainSlug}/` },
            { '@type': 'ListItem', 'position': 4, 'name': t('quiz.crumbQuiz'), 'item': `https://quizbuffet.com/${certSlug}/${domainSlug}/quiz/` },
          ],
        },
      ],
    });
  }

  // ?q=<id> (link in a copy credit): open the session on that question, skipping the
  // completed, results, and pending-explanation screens.
  const deepId = takeDeepLinkId();
  const deep = deepId === null ? null : questions.find(q => String(q.id) === deepId);
  if (deep) {
    sessionStorage.removeItem(`qbs_${storageKey}_screen`);
    clearWrongAnswer(storageKey);
  }

  const prog = getDomainProgress(storageKey);

  if (prog.completed && !deep) {
    document.getElementById('quiz-meta').textContent = t('quiz.completed', { name: domainName });
    renderDomainComplete(await fillQueue([...questions]), prog.failed, storageKey, backLink, certMeta);
    return;
  }

  const screen = sessionStorage.getItem(`qbs_${storageKey}_screen`);
  if (screen === 'results') {
    document.getElementById('quiz-meta').textContent = t('quiz.sessionResults', { name: domainName });
    const sessionIds = JSON.parse(sessionStorage.getItem(`qbs_${storageKey}_session_ids`) || '[]');
    const map = Object.fromEntries(questions.map(q => [q.id, q]));
    const sessionQueue = await fillQueue(sessionIds.filter(id => map[id]).map(id => map[id]));
    renderResults(sessionQueue, storageKey, backLink, questions.length);
    return;
  }

  // A session already under way (a reload) resumes whole at its position (saveSessionSlot);
  // otherwise a new one is cut from the saved order.
  const slot = deep ? null : resumeSessionSlot(storageKey, questions);
  let queue = slot ? slot.queue : getSessionQueue(questions, prog.correct, storageKey, limit);
  const start = slot ? slot.index : 0;
  if (deep) {
    pinQuestion(storageKey, deep.id);
    queue = [deep, ...getSessionQueue(questions, prog.correct, storageKey, limit).filter(q => q.id !== deep.id)];
  }
  if (!slot) saveSessionSlot(storageKey, queue);

  const pending = getWrongAnswer(storageKey);
  if (pending) {
    const wrongQ = await resolveStub(questions.find(q => q.id === pending.questionId));
    if (wrongQ) {
      showPendingExplanation(wrongQ, pending.chosen, () => {
        clearWrongAnswer(storageKey);
        loadNextQuestion(queue, start, storageKey, domainName, backLink, questions.length);
      }, pending.order, { why: true });
      mountStarButton(wrongQ, storageKey);
      return;
    }
    clearWrongAnswer(storageKey);
  }

  if (!queue.length) {
    document.getElementById('question').innerHTML = `<p style="padding:12px 0">${t('quiz.noneRemaining')} <a href="${backLink}">${t('common.back')}</a></p>`;
    return;
  }

  loadNextQuestion(queue, start, storageKey, domainName, backLink, questions.length);
}
