// One card: the question on the front (difficulty badge, the domain too in a cert-wide deck, stem, code), the correct
// answer and its explanation on the back. Both faces share one grid cell, so the card keeps its
// size through the flip. Every face carries the copy-credit marker.
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { questionRefAttr } from '../../../components/copyCredit/questionRefAttr.js';
import { t } from '../../../i18n/t.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

export function flashCardHtml(q, flipped, showDomain) {
  const ref = questionRefAttr(q);
  const diff = ['easy', 'medium', 'medium-hard', 'hard'].includes(q.difficulty) ? q.difficulty : '';
  const badges = `${showDomain && q._domainName ? `<span class="badge-domain">${esc(q._domainName)}</span>` : ''}${diff ? `<span class="badge-difficulty badge-${diff}">${t(`difficulty.${diff}`)}</span>` : ''}`;
  const right = q.answers.find(a => a.id === q.correct) || { id: q.correct, text: '' };
  const code = (c, cls = '') => (c ? `<pre class="q-code ${cls}"${ref}>${esc(c)}</pre>` : '');
  return `<div class="flc-card${flipped ? ' flc-flipped' : ''}" tabindex="-1">
    <div class="flc-face flc-front"${flipped ? ' inert' : ''}>
      ${badges ? `<div class="question-badges">${badges}</div>` : ''}
      <p class="flc-q${q.text.length > 160 ? ' flc-long' : ''}"${ref}>${formatQuizText(q.text)}</p>${code(q.code)}
      <p class="flc-tap" aria-hidden="true">${t('flash.tap')}</p>
    </div>
    <div class="flc-face flc-back"${flipped ? '' : ' inert'}>
      <p class="flc-kicker">${t('flash.answer')}</p>
      <p class="flc-a"${ref}>${right.id.toUpperCase()}. ${formatQuizText(right.text)}</p>${code(right.code, 'q-code-answer')}
      <p class="flc-exp"${ref}>${formatQuizText(q.explanations?.[q.correct] || '')}</p>
    </div>
  </div>`;
}
