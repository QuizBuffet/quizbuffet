// After a question: the right answer marked, who picked what, who scored (or who is out in
// the finale), the right answer's explanation, and the scores. The host moves on with Next.
import { partyHeadHtml } from './partyHeadHtml.js';
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { partyNames } from './partyNames.js';
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyRevealHtml(view, host) {
  const { q, reveal: r } = view;
  const ref = q.ref ? ` data-qb-q="${q.ref}"` : '';
  const pickers = id => Object.keys(r.chosen).filter(p => r.chosen[p] === id);
  const items = q.answers.map(a => {
    const who = pickers(a.id);
    const ok = a.id === r.correct;
    return `<div class="explanation-item"><span class="${ok ? 'explanation-correct' : 'explanation-wrong'}">${ok ? '✓' : '✗'} ${a.id.toUpperCase()}. ${formatQuizText(a.text)}</span>${who.length ? `<small>${partyNames(view, who)}</small>` : ''}</div>`;
  }).join('');
  const pts = { count: r.gained, n: fmtNum(r.gained) };
  let line;
  if (r.stand) {
    const mine = view.conn === 'pass' ? `${t(r.chosen[r.player] === r.correct ? 'party.standRight' : 'party.standMiss', { name: partyNames(view, [r.player]) })} ` : '';
    const out = r.allMissed ? t('party.allMissed') : r.out.length ? t('party.outNow', { count: r.out.length, names: partyNames(view, r.out) }) : '';
    line = `${mine}${out}` || t('party.allStay');
  } else if (view.conn === 'pass') {
    line = r.winner ? t('party.passRight', { name: partyNames(view, [r.winner]), ...pts }) : t('party.passWrong', { name: partyNames(view, [r.player]) });
  } else {
    line = r.winner ? t('party.gotIt', { name: partyNames(view, [r.winner]), ...pts }) : t('party.nobody');
  }
  const next = host ? `<button type="button" class="next-btn" id="next-btn" data-act="next">${t('party.next')}</button>` : `<p class="party-line">${t('party.waitHost')}</p>`;
  return `${partyHeadHtml(view)}
    <p class="party-result" role="status">${line}</p>
    <p class="question-text"${ref}>${formatQuizText(q.text)}</p>
    <div class="explanation"${ref}>${items}<p class="party-why">${formatQuizText(r.explanation)}</p></div>
    ${next}
    <div class="party-live">${partyPlayersHtml(view)}</div>`;
}
