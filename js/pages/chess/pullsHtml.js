// Under the board: the numbers, the tip and Start over. On phones (under 900px, so a lesson never
// scrolls) the numbers and the tip are two pull tabs on the screen edges, the count showing on the
// tab; each opens a drawer over the board. On wide screens the tabs are hidden and the drawers'
// content simply stands beside the board.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { CHESS } from '../../data/chess.js';
import { esc } from '../mentalMath/esc.js';

export function pullsHtml(g, tiles) {
  const l = g.lesson;
  const tab = (id, label) => `<button type="button" class="ch-tab" data-act="pull" aria-expanded="false" aria-controls="ch-dr-${id}">${label}</button>`;
  return `<div class="ch-pulls">
          <section class="ch-pull ch-pull-r">${tab('n', `${esc(t('ch.tMoves'))} <b>${fmtNum(g.pm)} / ${fmtNum(l.best || CHESS.HOLD)}</b>`)}
            <div class="ch-drawer" id="ch-dr-n">${tiles}<p class="ch-dhint">${esc(t('ch.hint'))}</p></div></section>
          <section class="ch-pull ch-pull-l">${tab('tip', esc(t('ch.tip')))}
            <div class="ch-drawer" id="ch-dr-tip"><div class="ch-tip"><h3>${esc(t('ch.tip'))}</h3><p>${esc(t(`ch.l${l.id}.tip`))}</p></div><button type="button" class="ch-pill ch-help" data-act="learn">${esc(t('ch.gd.show'))}</button></div></section>
          <button type="button" class="ch-pill ch-again" data-act="retry">${esc(t('ch.restart'))}</button>
        </div>`;
}
