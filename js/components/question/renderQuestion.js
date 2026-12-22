import { getFlaggedQuestions } from '../../storage/getFlaggedQuestions.js';
import { toggleFlag } from '../../storage/toggleFlag.js';
import { formatQuizText } from '../../utils/formatQuizText.js';
import { t } from '../../i18n/t.js';
import { questionRefAttr } from '../copyCredit/questionRefAttr.js';
import { orderedAnswers } from './orderedAnswers.js';
import { signImgHtml } from '../signImg/signImgHtml.js';

function escapeHtml(s) {
  return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
}

function codeBlock(code, ref) {
  return code ? `<pre class="q-code"${ref}>${escapeHtml(code)}</pre>` : '';
}

// order: answer ids in display order (practice shuffles them, see choiceOrder.js); omitted means
// the written order. Letters on screen follow the position; data-id stays the answer's own id.
export function renderQuestion(question, onAnswer, storageKey, order) {
  const diff = question.difficulty || '';
  const diffLabel   = ['easy', 'medium', 'medium-hard', 'hard'].includes(diff) ? t(`difficulty.${diff}`) : diff;
  const badge       = diff ? `<span class="badge-difficulty badge-${diff}">${diffLabel}</span>` : '';
  const domainBadge = question._domainName ? `<span class="badge-domain">${question._domainName}</span>` : '';
  const objBadge    = question.objective   ? `<span class="badge-objective">${t('quiz.objective', { objective: question.objective })}</span>` : '';
  const ref = questionRefAttr(question);
  // Flags belong to the question's own domain (a mixed quiz's session key is <cert>--__mix__).
  const flagKey = storageKey && (question._storageKey || storageKey);
  const flagged = flagKey && getFlaggedQuestions(flagKey).includes(question.id);

  document.getElementById('question').innerHTML =
    `<div class="question-header">
      <div class="question-badges">${domainBadge}${objBadge}${badge}</div>
      <div class="question-header-right">
        <span class="question-id">#${question.id}</span>
        <button class="flag-btn${flagged ? ' flagged' : ''}" id="flag-btn" title="${t('quiz.flagTitle')}" aria-label="${flagged ? t('quiz.unflagAria') : t('quiz.flagAria')}" aria-pressed="${flagged}">&#9873;</button>
      </div>
    </div>
    ${signImgHtml(question)}
    <p class="question-text"${ref}>${formatQuizText(question.text)}</p>
    ${codeBlock(question.code, ref)}`;

  document.getElementById('answers').innerHTML = orderedAnswers(question, order)
    .map(a => `<button class="answer-btn" data-id="${a.id}" data-letter="${a.letter}"${ref} aria-label="${t('quiz.answerAria', { letter: a.letter, text: escapeHtml(a.text) })}">
      <span><span translate="no">${a.letter}. </span>${formatQuizText(a.text)}${a.code ? `<pre class="q-code q-code-answer">${escapeHtml(a.code)}</pre>` : ''}</span>
      <kbd class="answer-key" translate="no">${a.letter}</kbd>
    </button>`)
    .join('');

  document.querySelectorAll('.answer-btn').forEach(btn => {
    btn.addEventListener('click', () => onAnswer(btn.dataset.id));
  });

  if (storageKey) {
    document.getElementById('flag-btn').addEventListener('click', () => {
      const nowFlagged = toggleFlag(flagKey, question.id);
      const btn = document.getElementById('flag-btn');
      btn.classList.toggle('flagged', nowFlagged);
      btn.setAttribute('aria-label', nowFlagged ? t('quiz.unflagAria') : t('quiz.flagAria'));
      btn.setAttribute('aria-pressed', nowFlagged);
    });
  }
}
