// The start view: one huge gold Start (owner: "where is start?"), which reads Continue with the next
// situation's number for a browser that has seen some, a line on how it plays, and Start over. The
// build draws it too, with Start disabled until the script runs. A finished lap reads Start again.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { lapStats } from './lapStats.js';

export function homeHtml(store, ready, total) {
  const s = lapStats(store, total);
  const going = s.seen > 0 && s.left > 0;
  const sub = going ? t('mn.contSub', { n: fmtNum(s.seen + 1), total: fmtNum(total), right: fmtNum(s.right) })
    : s.seen > 0 ? t('mn.lapDone', { total: fmtNum(total), right: fmtNum(s.right) }) : t('mn.startSub', { n: fmtNum(total) });
  return `
      <button type="button" class="mn-gold mn-go" data-act="start"${ready ? '' : ' disabled'}><span class="mn-got">${esc(t(going ? 'mn.cont' : s.seen > 0 ? 'mn.again' : 'mn.start'))}</span><span class="mn-gos">${esc(sub)}</span></button>
      <p class="mn-howline">${esc(t('mn.howLine'))}</p>
      ${going ? `<p class="mn-overrow"><button type="button" class="mn-link" data-act="over">${esc(t('mn.over'))}</button></p>` : ''}`;
}
