// The gold-framed player card of the home view (owner redesign 2026-12-30): the rank on a gold
// medallion with the bar to the next rank, then Best score and Day streak as raised tiles. Every
// number is the player's live value (the build draws it for a new visitor).
import { bigHtml } from './bigHtml.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from './esc.js';
import { rankOf } from './rankOf.js';

const STAR = '<svg viewBox="0 0 24 24" width="40" height="40" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6.2 6.6.7-5 4.5 1.4 6.6L12 17.2l-5.9 3.3 1.4-6.6-5-4.5 6.6-.7z"/></svg>';

export function playerCardHtml(s) {
  // the rank follows lifetime points; Best score is the higher of the 1-minute best and the best Start round
  const pts = s.pts || 0;
  const r = rankOf(pts);
  const toNext = r.next === null ? t('mm.rankTop') : t('mm.rankNext', { n: fmtNum(r.next - pts), rank: t(`mm.rank${r.i + 1}`) });
  const best = Math.max(s.best || 0, s.pb || 0);
  const bestN = (s.pb || 0) > (s.best || 0) ? s.pbr || 0 : s.bestRight || 0;
  const st = s.streak;
  const streakSub = st.n ? `${t('mm.streak', { count: st.n, n: fmtNum(st.n) })} ${t(st.today ? 'mm.streakToday' : 'mm.streakKeep')}` : t('mm.streakNone');
  const bestSub = best ? t('mm.bestRight', { count: bestN, n: fmtNum(bestN) }) : t('mm.bestNone');
  return `<section class="mh-me" aria-label="${esc(t('mm.h.me'))}">
        <div class="mh-rank">
          <span class="mh-medallion">${STAR}</span>
          <div class="mh-rank-t">
            <p class="mh-lab">${esc(t('mm.rankLabel'))}</p>
            <p class="mh-rankname">${esc(t(`mm.rank${r.i}`))}</p>
            <span class="mh-bar" aria-hidden="true"><i style="width:${Math.round(r.pct * 100)}%"></i></span>
            <p class="mh-sub">${esc(t('mm.h.pts', { n: fmtNum(pts) }))} ${esc(toNext)}</p>
          </div>
        </div>
        <div class="mh-tiles">
          <p class="mh-tile">${bigHtml(best)}<span class="mh-lab">${esc(t('mm.best'))}</span><span class="mh-sub">${esc(bestSub)}</span></p>
          <p class="mh-tile${s.hl ? ' mh-lit' : ''}">${bigHtml(s.hl || 0)}<span class="mh-lab">${esc(t('mm.h.hl'))}</span><span class="mh-sub">${esc(t(s.hl ? 'mm.h.hlSub' : 'mm.h.hlNone'))}</span></p>
          <p class="mh-tile${st.n ? ' mh-lit' : ''}"><b>${fmtNum(st.n)}</b><span class="mh-lab">${esc(t('mm.streakLabel'))}</span><span class="mh-sub">${esc(streakSub)}</span></p>
        </div>
      </section>`;
}
