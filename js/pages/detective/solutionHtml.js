// The worked solution, one step per line, under its heading.
import { t } from '../../i18n/t.js';
import { esc } from '../mentalMath/esc.js';

export function solutionHtml(c) {
  return `<h3 class="dt-sh">${esc(t('dt.solutionTitle'))}</h3>
          <ol class="dt-sol" lang="en">${c.solution.map(x => `<li>${esc(x)}</li>`).join('')}</ol>`;
}
