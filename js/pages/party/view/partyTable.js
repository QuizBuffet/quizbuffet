// Puts a Make it social game frame on the card table (fixed colours, partyTableCss.js): the
// table class on <main>, the no-zoom full-height body (each screen scrolls inside itself), and
// Exit labelled "Leave". The caller removes pt-table in its onClose.
import { partyFxCss } from './partyFxCss.js';
import { partyTableCss } from './partyTableCss.js';
import { t } from '../../../i18n/t.js';

export function partyTable(main, gs) {
  partyFxCss();
  partyTableCss();
  main.classList.add('pt-table');
  gs.box.classList.add('pt-box');
  const label = gs.bar.querySelector('.gs-exit span');
  if (label) label.textContent = t('game.leave');
}
