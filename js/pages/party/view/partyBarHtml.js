// The Make it social top bar (inside the game frame's .gs-info): "QuizBuffet / Make it social ·
// <test>" on wide screens, "Make it social" over a short status line on phones, then the pills:
// "Room open" in an online lobby, "3 of 10" and the score on a question. The score is this
// phone's player online, or the player holding the phone in pass the phone. Every number comes
// from the view.
import { partyEsc } from './partyEsc.js';
import { PT_STAR } from './partyIcons.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

const PLAY = ['count', 'q', 'reveal'];

export function partyBarHtml(name, view = null) {
  const v = view || {};
  const counting = PLAY.includes(v.phase) && !v.meta?.stand && v.total;
  const open = v.phase === 'lobby' && v.conn === 'online' && v.code;
  const sub = counting ? t('party.qNum', { n: fmtNum(v.num), total: fmtNum(v.total) }) : open ? t('party.subRoom', { name }) : name;
  const pills = [];
  if (open) pills.push(`<span class="pt-pill pt-status"><span class="pt-led" aria-hidden="true"></span>${t('party.roomOpen')}</span>`);
  if (counting) pills.push(`<span class="pt-pill pt-ofpill">${t('party.ofTotal', { n: `<span class="pt-num pt-num-white">${fmtNum(v.num)}</span>`, total: fmtNum(v.total) })}</span>`);
  const who = v.conn === 'online' ? v.me : v.phase === 'reveal' ? v.reveal?.player : v.turn;
  const p = [...PLAY, 'board'].includes(v.phase) && v.players?.find(x => x.id === who);
  if (p) {
    const label = v.conn === 'online' ? t('party.scoreAria', { n: fmtNum(p.score) }) : t('party.scoreOf', { name: partyEsc(p.name), n: fmtNum(p.score) });
    pills.push(`<span class="pt-pill pt-score" title="${label}"><span class="pt-num pt-num-yellow">${PT_STAR}</span><span class="pt-score-t" aria-hidden="true">${t('party.scorePill', { n: `<b>${fmtNum(p.score)}</b>` })}</span><span class="party-sr">${label}</span></span>`);
  }
  return `<span class="pt-brand"><span class="pt-logo">QuizBuffet</span><span class="pt-slash" aria-hidden="true">/</span><span class="pt-bname">${partyEsc(t('party.barName', { name }))}</span></span>
    <span class="pt-ptitle"><span class="pt-pname">${t('mode.social')}</span><span class="pt-psub">${partyEsc(sub)}</span></span>
    <span class="pt-tpills">${pills.join('')}</span>`;
}
