// One card, drawn like a playing card (corner indexes: the difficulty as one to four diamonds on
// the front, the right letter on the back, decorative and hidden from screen readers).
// The question on the front (domain chip on a cert-wide deck, difficulty chip with a
// four-step meter, the stem, code, a "Tap to flip" cue), the correct answer on the back (its
// letter as a badge, the answer, then the explanation). Both faces fill the same card; each
// face's .flc-in is its own scroll box (data-fit: fitFlash.js sizes its text). Every face
// carries the copy-credit marker.
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { questionRefAttr } from '../../../components/copyCredit/questionRefAttr.js';
import { t } from '../../../i18n/t.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LEVELS = ['easy', 'medium', 'medium-hard', 'hard'];
const FLIP = '<svg viewBox="0 0 20 20" width="16" height="16" aria-hidden="true" focusable="false"><path d="M4 8a6 6 0 0 1 11-2.5M16 12a6 6 0 0 1-11 2.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/><path d="M15.5 2.5v3.5H12M4.5 17.5V14H8" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

export function flashCardHtml(q, flipped, showDomain) {
  const ref = questionRefAttr(q);
  const lvl = LEVELS.indexOf(q.difficulty);
  const meter = lvl < 0 ? '' : `<span class="flc-meter" aria-hidden="true">${LEVELS.map((_, i) => `<i${i <= lvl ? ' class="on"' : ''}></i>`).join('')}</span>`;
  const chips = `${showDomain && q._domainName ? `<span class="flc-chip flc-chip-dom">${esc(q._domainName)}</span>` : ''}${lvl < 0 ? '' : `<span class="flc-chip">${meter}${t(`difficulty.${q.difficulty}`)}</span>`}`;
  const right = q.answers.find(a => a.id === q.correct) || { id: q.correct, text: '' };
  const pips = '<i></i>'.repeat(Math.max(1, lvl + 1));
  const idx = inner => `<span class="flc-idx flc-idx-a" aria-hidden="true">${inner}</span><span class="flc-idx flc-idx-b" aria-hidden="true">${inner}</span>`;
  const letter = esc(String(right.id).toUpperCase());
  const code = (c, cls = '') => (c ? `<pre class="q-code ${cls}"${ref}>${esc(c)}</pre>` : '');
  return `<div class="flc-card${flipped ? ' flc-flipped' : ''}" tabindex="-1">
    <div class="flc-face flc-front"${flipped ? ' inert' : ''}>${idx(pips)}
      ${chips ? `<div class="flc-chips">${chips}</div>` : ''}
      <div class="flc-in" data-fit><div class="flc-mid">
        <p class="flc-q${q.text.length > 160 ? ' flc-long' : ''}"${ref}>${formatQuizText(q.text)}</p>${code(q.code)}
      </div></div>
      <p class="flc-tap" aria-hidden="true">${FLIP}${t('flash.tap')}</p>
    </div>
    <div class="flc-face flc-back"${flipped ? '' : ' inert'}>${idx(`${letter}<i></i>`)}
      <div class="flc-head"><span class="flc-letter" aria-hidden="true">${esc(String(right.id).toUpperCase())}</span><span class="flc-kicker">${t('flash.answer')}</span></div>
      <div class="flc-in" data-fit><div class="flc-mid">
        <p class="flc-a"${ref}><span class="flc-sr">${esc(String(right.id).toUpperCase())}. </span>${formatQuizText(right.text)}</p>${code(right.code, 'q-code-answer')}
        <p class="flc-exp"${ref}>${formatQuizText(q.explanations?.[q.correct] || '')}</p>
      </div></div>
    </div>
  </div>`;
}
