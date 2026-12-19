// After a question: who scored and how (points line, lead change), every choice with the right
// one lit and pickers' avatars on theirs, the right answer's explanation, and the scores. The host moves on with Next.
import { partyHeadHtml } from './partyHeadHtml.js';
import { partyPlayersHtml } from './partyPlayersHtml.js';
import { partyNames } from './partyNames.js';
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { partyGainHtml } from './partyGainHtml.js';
import { partyWaitHtml } from './partyWaitHtml.js';
import { partyHostNextHtml } from './partyHostNextHtml.js';

export function partyRevealHtml(view, host) {
  const { q, reveal: r } = view;
  const ref = q.ref ? ` data-qb-q="${q.ref}"` : '';
  const pickers = id => Object.keys(r.chosen).filter(p => r.chosen[p] === id);
  // Dramatic reveal: every choice stays readable, the right one lit, the others dimmed (border and
  // weight, never opacity, so the text keeps its contrast), and each picker's avatar on their choice.
  const items = q.answers.map(a => {
    const who = pickers(a.id);
    const ok = a.id === r.correct;
    const dots = who.map(id => partyAvatarHtml(view.players.find(p => p.id === id)?.name || '?')).join('');
    return `<li class="party-choice-row${ok ? ' is-right' : ' is-dim'}"${ref}><span class="party-choice-mark" aria-hidden="true">${ok ? '✓' : ''}</span>
      <span class="party-choice-text">${a.id.toUpperCase()}. ${formatQuizText(a.text)}</span>${who.length ? `<span class="party-dots" aria-label="${t('party.pickedBy', { names: partyNames(view, who) })}">${dots}</span>` : ''}</li>`;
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
  const lead = r.leadChange ? `<p class="party-lead" role="status">${t('party.leadChange', { name: partyNames(view, [r.leadChange]) })}</p>` : '';
  const next = host ? partyHostNextHtml(view, t('party.next')) : partyWaitHtml(view);
  return `${partyHeadHtml(view)}
    <p class="party-result" role="status">${line}</p>
    <p class="question-text"${ref}>${formatQuizText(q.text)}</p>
    ${partyGainHtml(r)}${lead}
    <ol class="party-choices">${items}</ol>
    <p class="party-why"${ref}>${formatQuizText(r.explanation)}</p>
    ${next}
    <div class="party-live">${partyPlayersHtml(view)}</div>`;
}
