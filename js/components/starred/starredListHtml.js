// One row per test with starred questions: the test name (to its page), the count, then
// "Practice starred" (data-star-practice, startStarredPractice sets the session on click) and
// "Flashcards" (?mode=flashcards&deck=starred). Shared by /progress/ (#starred) and the Saved tab;
// cls prefixes the class names (qb-sp on /progress/, svt in the tab).
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));

export function starredListHtml(list, cls) {
  return `<ul class="${cls}-stars">${list.map(({ cert, keys }) => `
    <li class="${cls}-star"><a class="${cls}-star-name" href="/${esc(cert.slug)}/" data-star-link="test" data-star-test="${esc(cert.slug)}">${esc(cert.name)}</a>
      <span class="${cls}-star-count">${t('star.count', { count: keys.length, n: fmtNum(keys.length) })}</span>
      <span class="${cls}-star-go">
        <a class="${cls}-star-btn" href="${modeLaunchUrl('practice', cert.slug, null)}" data-star-link="practice" data-star-test="${esc(cert.slug)}">${t('star.practiceShort')}</a>
        <a class="${cls}-star-btn" href="${modeLaunchUrl('flashcards', cert.slug, null)}&amp;deck=starred" data-star-link="flashcards" data-star-test="${esc(cert.slug)}">${t('star.flashShort')}</a>
      </span></li>`).join('')}</ul>`;
}
