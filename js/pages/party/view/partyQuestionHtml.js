// One question, the same on every phone: the question ticket (online, the countdown ring and the
// speed bonus note; the chips; the stem) and four colour tiles. Tiles are off once you have
// answered, when you are out of the finale, or (pass the phone) for nobody else. The foot says
// your status, how many have answered and, for an online player, your place in the standings.
// Wide screens add the live leaderboard and the question progress on the right.
import { PARTY } from '../../../data/party.js';
import { partyHeadHtml } from './partyHeadHtml.js';
import { partyDoubleHtml } from './partyDoubleHtml.js';
import { partyTilesHtml } from './partyTilesHtml.js';
import { partyRingHtml } from './partyRingHtml.js';
import { partySideHtml } from './partySideHtml.js';
import { partyProgressHtml } from './partyProgressHtml.js';
import { partyStandingHtml } from './partyStandingHtml.js';
import { partyAvatarHtml } from './partyAvatarHtml.js';
import { partyNames } from './partyNames.js';
import { partyEsc } from './partyEsc.js';
import { formatQuizText } from '../../../utils/formatQuizText.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';
import { signImgHtml } from '../../../components/signImg/signImgHtml.js';

export function partyQuestionHtml(view) {
  const q = view.q;
  // Pass the phone: the player holding the phone (view.me is always the first player there).
  const me = view.players.find(p => p.id === (view.conn === 'pass' ? view.turn : view.me));
  const out = view.meta?.stand && me?.out;
  const off = view.mine !== null || out || !me;
  const online = view.conn === 'online';
  const ref = q.ref ? ` data-qb-q="${q.ref}"` : '';
  const size = q.text.length > 200 ? ' is-long' : q.text.length > 110 ? ' is-mid' : '';
  const status = out ? t('party.youOut') : view.mineWrong ? t('party.notIt') : view.mine !== null ? t('party.lockedIn') : '';
  return `<div class="pt-scr pt-play pt-qscr">
    <div class="pt-main">
      <div class="pt-prog-top">${partyProgressHtml(view)}</div>
      ${partyDoubleHtml(view)}
      <section class="pt-ticket pt-qcard${online ? '' : ' pt-qcard-plain'}">
        ${online ? partyRingHtml(PARTY.QUESTION_MS) : ''}
        <div class="pt-qbody">${partyHeadHtml(view, online)}
          ${signImgHtml(q, { cls: 'q-sign-game' })}<p class="question-text pt-qtext${size}"${ref}>${formatQuizText(q.text)}</p>${q.code ? `<pre class="q-code">${partyEsc(q.code)}</pre>` : ''}</div>
      </section>
      ${partyTilesHtml(view, off)}
    </div>
    <div class="pt-foot pt-qfoot">
      <p class="pt-mystatus" role="status">${status}</p>
      <div class="party-live">${online ? answeredLine(view) : turnLine(view)}</div>
    </div>
    ${partySideHtml(view)}
  </div>`;
}

function answeredLine(view) {
  const playing = view.players.filter(p => !(view.meta?.stand && p.out));
  const dots = view.answered.map(id => partyAvatarHtml(view.players.find(p => p.id === id)?.name || '?')).join('');
  const standing = partyStandingHtml(view);
  const line = t(view.meta?.stand ? 'party.answeredOf' : 'party.answeredFirst', { n: fmtNum(view.answered.length), total: fmtNum(playing.length) });
  const names = view.answered.length ? `<span class="party-sr">${t('party.answered', { names: partyNames(view, view.answered) })}</span>` : '';
  return `<p class="pt-answered">${dots ? `<span class="party-dots" aria-hidden="true">${dots}</span>` : ''}<span>${line}${standing ? `<span class="pt-standing">${standing}</span>` : ''}</span>${names}</p>`;
}

function turnLine(view) {
  const p = view.players.find(x => x.id === view.turn);
  return p ? `<p class="pt-answered">${partyAvatarHtml(p.name)}<span>${t('party.turnOf', { name: partyEsc(p.name) })}</span></p>` : '';
}
