// Inner HTML of the Supercharge panel's mode list: the available panel modes for this page,
// grouped by level (plus the My starred row first under level 0, starredRowHtml), a locked one showing how to unlock it, and "Unlock all" while anything
// is locked. Returns '' when no panel mode is available yet (planned modes stay invisible).
import { MODES, SUPERCHARGE_LEVEL1_ANSWERS } from '../../data/modes.js';
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';
import { modeFitsTest } from '../../utils/modeFitsTest.js';
import { starredRowHtml } from '../starred/starredRowHtml.js';

export function superchargeModesHtml(certSlug, domainSlug, progress, modes = MODES) {
  const scope = domainSlug ? 'domain' : 'cert';
  const list = modes.filter(m => m.place === 'panel' && m.available && m.scopes.includes(scope) && modeFitsTest(m.id, certSlug));
  const hint = level => level === 1
    ? t('supercharge.lock1', { count: SUPERCHARGE_LEVEL1_ANSWERS, done: progress.answered })
    : t('supercharge.lock2');
  // "My starred" (owner plan #8): a level-0 row when this page's scope has starred questions.
  const star = starredRowHtml(certSlug, domainSlug);
  let locked = 0;
  const groups = [0, 1, 2].map(level => {
    const items = list.filter(m => m.level === level);
    const extra = level === 0 ? star : '';
    if (!items.length && !extra) return '';
    const open = level <= progress.level;
    if (!open) locked += items.length;
    const lis = items.map(m => open
      ? `<li><a href="${modeLaunchUrl(m.id, certSlug, domainSlug)}" class="sc-mode" data-mode="${m.id}">${t(m.label)}</a></li>`
      : `<li class="sc-locked"><span class="sc-mode-name">${t(m.label)}</span> <span class="sc-hint">${hint(level)}</span></li>`).join('');
    return `<h3 class="sc-level">${t(`supercharge.level${level}`)}</h3><ul class="sc-list">${extra}${lis}</ul>`;
  }).join('');
  if (!groups) return '';
  return groups + (locked ? `<button type="button" class="sc-unlock">${t('supercharge.unlockAll')}</button>` : '');
}
