// The game bar: "QuizBuffet / Word Scramble: <name>" on wide screens, the mode name (with
// "Term n of N" and the clock under it during a round) in the middle on phones; during a round
// also the progress dots, SCORE as a split-flap counter, STREAK as the tomato coin and CLOCK
// (aria-hidden, the points rule is on the start screen). prev: the score last drawn, so changed
// digits flip. Returns HTML.
import { t } from '../../../i18n/t.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { scrEsc } from './scrEsc.js';
import { scrFlapHtml } from './scrFlapHtml.js';
import { scrCoinHtml } from './scrCoinHtml.js';
import { scrDotsHtml } from './scrDotsHtml.js';

export function scrInfo(s, name, prev) {
  const play = s.status === 'play';
  const prog = play ? t('scr.progress', { n: fmtNum(s.i + 1), total: fmtNum(s.keys.length) }) : '';
  const brand = `<span class="scr-brand"><span class="scr-logo">QuizBuffet</span><span class="scr-slash" aria-hidden="true">/</span><span class="scr-bname">${scrEsc(t('scr.title', { name }))}</span></span>
    <span class="scr-ptitle"><span class="scr-pname">${t('mode.wordScramble')}</span>${play ? `<span class="scr-psub">${prog} \u00b7 <span class="scr-clock" aria-hidden="true"></span></span>` : ''}</span>`;
  if (!play) return brand;
  return `${brand}
    <span class="scr-hprog">${scrDotsHtml(s)}<span class="scr-lab">${prog}</span></span>
    <span class="scr-hstat scr-hscore"><span class="scr-lab" aria-hidden="true">${t('scr.scoreLabel')}</span>${scrFlapHtml(s.score, prev)}<span class="scr-sr">${t('scr.score', { n: fmtNum(s.score) })}</span></span>
    <span class="scr-hstat scr-hstreak"><span class="scr-lab" aria-hidden="true">${t('scr.streakLabel')}</span>${scrCoinHtml(s.streak)}</span>
    <span class="scr-hstat scr-hclock" aria-hidden="true"><span class="scr-lab">${t('scr.clockLabel')}</span><span class="scr-clock"></span></span>`;
}
