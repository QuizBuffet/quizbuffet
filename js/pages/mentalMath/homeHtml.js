// The top of the mental math box (also drawn by the build with an empty store, buttons disabled,
// so the script's first draw moves nothing): one big Start (endless play, no clock) over the
// 1-minute challenge and Learn it
// (owner 2026-12-30: "where is start?"), then the player's card (rank, best score, day streak, badges) and the Daily 10.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { levelPickHtml } from './levelPickHtml.js';
import { MM } from '../../data/mentalMath.js';
import { esc } from './esc.js';
import { rankOf } from './rankOf.js';
import { dailyCardHtml } from './dailyCardHtml.js';
import { badgesHtml } from './badgesHtml.js';
import { flame } from './flame.js';
import { learnLine } from './learnLine.js';


export function homeHtml(s) {
  const off = s.ready ? '' : ' disabled';
  const r = rankOf(s.best || 0);
  const rankName = t(`mm.rank${r.i}`);
  const toNext = r.next === null ? t('mm.rankTop') : t('mm.rankNext', { n: fmtNum(r.next - (s.best || 0)), rank: t(`mm.rank${r.i + 1}`) });
  const st = s.streak;
  const streakLine = st.n ? t('mm.streak', { count: st.n, n: fmtNum(st.n) }) : t('mm.streakNone');
  const streakSub = st.n ? t(st.today ? 'mm.streakToday' : 'mm.streakKeep') : '';
  return `
      <div class="mm-big">
        <button type="button" class="mm-bigbtn mm-go" data-act="play"${off}><span class="mm-bigt">${esc(t(s.play ? 'mm.cont' : 'mm.start'))}</span><span class="mm-bigs">${esc(s.play ? t('mm.contSub', { score: fmtNum(s.play.score), lv: s.play.lv }) : t('mm.startSub'))}</span></button>
        ${levelPickHtml(s)}
        <div class="mm-big2">
          <button type="button" class="mm-bigbtn mm-chal" data-act="go"${off}><span class="mm-bigt">${esc(t('mm.go'))}</span><span class="mm-bigs">${esc(t('mm.goSub', { n: MM.SECONDS }))}</span></button>
        <button type="button" class="mm-bigbtn mm-learn" data-act="learn"${off}><span class="mm-bigt">${esc(t('mm.learn'))}</span><span class="mm-bigs">${esc(learnLine(s.lessons))}</span></button>
        </div>
      </div>
      <div class="mm-me">
        <div class="mm-tile mm-rank"><span class="mm-lab">${esc(t('mm.rankLabel'))}</span><b>${esc(rankName)}</b><span class="mm-bar" aria-hidden="true"><i style="width:${Math.round(r.pct * 100)}%"></i></span><span class="mm-sub">${esc(toNext)}</span></div>
        <div class="mm-tile"><span class="mm-lab">${esc(t('mm.best'))}</span><b>${s.best ? fmtNum(s.best) : '0'}</b><span class="mm-sub">${esc(s.best ? t('mm.bestRight', { count: s.bestRight || 0, n: fmtNum(s.bestRight || 0) }) : t('mm.bestNone'))}</span></div>
        <div class="mm-tile mm-streak${st.n ? ' mm-lit' : ''}"><span class="mm-lab">${esc(t('mm.streakLabel'))}</span><b>${flame}${fmtNum(st.n)}</b><span class="mm-sub">${esc(streakLine)}${streakSub ? ` ${esc(streakSub)}` : ''}</span></div>
      </div>
      ${dailyCardHtml(s)}
      ${badgesHtml(s.bd || {})}
      <p class="mm-note">${esc(t('mm.saved'))}</p>`;
}
