// One question, the same on every phone. Answer buttons are off once you have answered, when
// you are out of the finale, or (pass the phone) for nobody else. Under them: your status and
// who has answered so far (live).
import { partyHeadHtml } from './partyHeadHtml.js';
import { partyNames } from './partyNames.js';
import { partyEsc } from './partyEsc.js';
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { t } from '../../../i18n/t.js';

export function partyQuestionHtml(view) {
  const q = view.q;
  const me = view.players.find(p => p.id === view.me);
  const out = view.meta?.stand && me?.out;
  const off = view.mine !== null || out || !me;
  const ref = q.ref ? ` data-qb-q="${q.ref}"` : '';
  const code = c => (c ? `<pre class="q-code">${partyEsc(c)}</pre>` : '');
  const btns = q.answers.map(a => `<button type="button" class="answer-btn${view.mine === a.id ? ` party-picked${view.mineWrong ? ' wrong party-shake' : ''}` : ''}" data-act="answer" data-c="${a.id}"${ref}${off ? ' disabled' : ''} aria-label="${t('quiz.answerAria', { letter: a.id.toUpperCase(), text: partyEsc(a.text) })}">
      <span>${a.id.toUpperCase()}. ${formatQuizText(a.text)}${code(a.code)}</span><kbd class="answer-key">${a.id.toUpperCase()}</kbd></button>`).join('');
  const status = out ? t('party.youOut') : view.mineWrong ? t('party.notIt') : view.mine !== null ? t('party.lockedIn') : '';
  const timer = view.conn === 'online' ? '<p class="party-clock party-qclock" data-style="clock"></p>' : '';
  return `${partyHeadHtml(view)}${timer}
    <p class="question-text"${ref}>${formatQuizText(q.text)}</p>${code(q.code)}
    <div class="party-answers" role="group" aria-label="${t('shell.answerChoices')}">${btns}</div>
    <p class="party-line" role="status">${status}</p>
    <div class="party-live">${view.conn === 'online' && view.answered.length ? `<p class="party-line">${t('party.answered', { names: partyNames(view, view.answered) })}</p>` : ''}</div>`;
}
