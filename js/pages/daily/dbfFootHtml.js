// The sheet's last line: the printer (QuizBuffet, an Artivico Lab project, as the site footer
// says) and a note on the right; phones print the short forms.
import { t } from '../../i18n/t.js';

const both = (wide, narrow) => `<span><span class="dbf-wide">${t(wide)}</span><span class="dbf-narrow">${t(narrow)}</span></span>`;

export function dbfFootHtml(rightKey) {
  return `<footer class="dbf-foot">${both('daily.printed', 'daily.printedShort')}${both(rightKey, `${rightKey}Short`)}</footer>`;
}
