// One card, drawn as a cream playing card (corner indexes: the difficulty as one to four diamonds).
// Front: the domain and "<difficulty> · <points> pts" (the card's base points), the stem and code,
// a "Tap to flip" cue. Back: an ANSWER chip, the correct answer in the display serif (no choice
// letter, a card shows no choices), then the explanation through cardExplanation.js. Both faces
// fill the same card; each face's .flc-in is its own scroll box (data-fit: fitFlash.js sizes its
// text). Every face carries the copy-credit marker.
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { questionRefAttr } from '../../../components/copyCredit/questionRefAttr.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { cardExplanation } from './cardExplanation.js';
import { cardPoints } from './cardPoints.js';
import { cornerIdx } from './cornerIdx.js';
import { FLIP } from './flashIcons.js';
import { signImgHtml } from '../../../components/signImg/signImgHtml.js';

const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const LEVELS = ['easy', 'medium', 'medium-hard', 'hard'];

export function flashCardHtml(q, flipped, domainName) {
  const ref = questionRefAttr(q);
  const pts = fmtNum(cardPoints(q));
  const lvl = t('flash.cardPts', { level: t(`difficulty.${LEVELS.includes(q.difficulty) ? q.difficulty : 'easy'}`), n: pts });
  const dom = q._domainName || domainName || '';
  const right = q.answers.find(a => a.id === q.correct) || { id: q.correct, text: '' };
  const idx = cornerIdx(q.difficulty);
  const code = (c, cls = '') => (c ? `<pre class="q-code ${cls}"${ref}>${esc(c)}</pre>` : '');
  return `<div class="flc-card${flipped ? ' flc-flipped' : ''}" tabindex="-1">
    <div class="flc-face flc-front"${flipped ? ' inert' : ''}>${idx}
      <div class="flc-fhead"><span class="flc-dom">${esc(dom)}</span><span class="flc-lvl">${lvl}</span></div>
      <div class="flc-in" data-fit><div class="flc-mid">
        ${signImgHtml(q, { cls: 'q-sign-game' })}<p class="flc-q${q.text.length > 160 ? ' flc-long' : ''}"${ref}>${formatQuizText(q.text)}</p>${code(q.code)}
      </div></div>
      <p class="flc-tap" aria-hidden="true">${t('flash.tap')} ${FLIP}</p>
    </div>
    <div class="flc-face flc-back"${flipped ? '' : ' inert'}>${idx}
      <div class="flc-in" data-fit><div class="flc-mid">
        <span class="flc-kicker">${t('flash.answer')}</span>
        <p class="flc-a"${ref}>${formatQuizText(right.text)}</p>${code(right.code, 'q-code-answer')}
        <p class="flc-exp"${ref}>${formatQuizText(cardExplanation(q))}</p>
      </div></div>
    </div>
  </div>`;
}
