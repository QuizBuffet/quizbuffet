// After a question: who scored and how (result line, points chips, lead change) on a ticket, the
// stem, the four tiles revealed (partyTilesHtml: right one lit with a check and words, the others
// dark, pickers' avatars on theirs), the right answer's explanation, and the live leaderboard.
// The host moves on with Next (pinned at the bottom on phones); players wait for the host.
import { partyHeadHtml } from './partyHeadHtml.js';
import { partyDoubleHtml } from './partyDoubleHtml.js';
import { partyTilesHtml } from './partyTilesHtml.js';
import { partySideHtml } from './partySideHtml.js';
import { partyProgressHtml } from './partyProgressHtml.js';
import { partyNames } from './partyNames.js';
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { partyGainHtml } from './partyGainHtml.js';
import { partyWaitHtml } from './partyWaitHtml.js';
import { partyHostNextHtml } from './partyHostNextHtml.js';
import { signImgHtml } from '../../../components/signImg/signImgHtml.js';

export function partyRevealHtml(view, host) {
  const { q, reveal: r } = view;
  const ref = q.ref ? ` data-qb-q="${q.ref}"` : '';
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
  return `<div class="pt-scr pt-play pt-revscr">
    <div class="pt-main">
      <div class="pt-prog-top">${partyProgressHtml(view)}</div>
      ${partyDoubleHtml(view)}
      <section class="pt-ticket pt-result${r.winner || (r.stand && !r.out.length) ? ' is-win' : ''}">
        ${partyHeadHtml(view)}
        <p class="pt-result-h" role="status">${line}</p>
        ${partyGainHtml(r)}${lead}
      </section>
      ${signImgHtml(q, { cls: 'q-sign-sm' })}<p class="question-text pt-rq"${ref}>${formatQuizText(q.text)}</p>
      ${partyTilesHtml(view, true, r)}
      <section class="pt-why"><h2 class="pt-kick">${t('party.why')}</h2><p class="party-why"${ref}>${formatQuizText(r.explanation)}</p></section>
    </div>
    <div class="pt-foot">${next}</div>
    ${partySideHtml(view)}
  </div>`;
}
