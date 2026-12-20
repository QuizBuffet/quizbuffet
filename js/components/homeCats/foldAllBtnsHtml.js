import { t } from '../../i18n/t.js';
import { foldState } from './foldState.js';

// "Collapse all" and "Expand all", next to "Arrange sections". Each shows only while it would
// change something (both when some sections are open and some collapsed).
export function foldAllBtnsHtml() {
  const { anyOpen, anyClosed } = foldState();
  return `<button type="button" class="hcat-fold" data-fold="collapse"${anyOpen ? '' : ' hidden'}>${t('homeCats.collapseAll')}</button>`
    + `<button type="button" class="hcat-fold" data-fold="expand"${anyClosed ? '' : ' hidden'}>${t('homeCats.expandAll')}</button>`;
}
