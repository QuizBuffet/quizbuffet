// Board format: categories across the top, points down the side (harder rows are worth more),
// cream tiles with the points, played ones dashed. Whoever answered the last question first
// picks next (online; the host can always pick, so a game never stalls); pass the phone, the
// player holding the phone picks. The live leaderboard sits on the right on wide screens.
import { partyCatLabel } from './partyCatLabel.js';
import { partySideHtml } from './partySideHtml.js';
import { partyNames } from './partyNames.js';
import { fmtNum } from '../../../i18n/fmtNum.js';
import { t } from '../../../i18n/t.js';

export function partyBoardHtml(view, host) {
  const b = view.board;
  const mine = view.picker === view.me || host;
  const head = b.cats.map(c => `<th scope="col">${partyCatLabel(c)}</th>`).join('');
  const rows = b.rows.map((v, r) => `<tr>${b.cats.map((c, col) => {
    const used = b.used[col][r];
    const cat = partyCatLabel(c).replace(/<[^>]+>/g, '');
    return `<td>${used ? `<span class="party-cell is-used" data-col="${col}" data-row="${r}" data-v="${fmtNum(v)}" aria-label="${t('party.cellUsed', { cat, n: fmtNum(v) })}"></span>`
      : `<button type="button" class="party-cell" data-act="pick" data-col="${col}" data-row="${r}" aria-label="${t('party.cellAria', { cat, n: fmtNum(v) })}"${mine ? '' : ' disabled'}>${fmtNum(v)}</button>`}</td>`;
  }).join('')}</tr>`).join('');
  const who = view.picker === view.me && view.conn === 'online' ? t('party.youPick') : t('party.picks', { name: partyNames(view, [view.picker]) });
  return `<div class="pt-scr pt-play pt-boardscr">
    <div class="pt-main">
      <div class="pt-prog-top"></div>
      <p class="pt-kick pt-kick-soft">${t('party.boardTitle')}</p>
      <p class="pt-result-h pt-on-navy" role="status">${who}</p>
      <div class="party-board-wrap"><table class="party-board"><thead><tr>${head}</tr></thead><tbody>${rows}</tbody></table></div>
    </div>
    ${partySideHtml(view)}
  </div>`;
}
