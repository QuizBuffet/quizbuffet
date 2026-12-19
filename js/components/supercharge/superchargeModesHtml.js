// Inner HTML of the Supercharge panel's mode list: the available panel modes for this page,
// grouped by level, a locked one showing how to unlock it, and "Unlock all" while anything
// is locked. Returns '' when no panel mode is available yet (planned modes stay invisible).
import { MODES, SUPERCHARGE_LEVEL1_ANSWERS } from '../../data/modes.js';
import { modeLaunchUrl } from '../../utils/modeLaunchUrl.js';
import { t } from '../../i18n/t.js';
import { modeFitsTest } from '../../utils/modeFitsTest.js';

export function superchargeModesHtml(certSlug, domainSlug, progress, modes = MODES) {
  const scope = domainSlug ? 'domain' : 'cert';
  const list = modes.filter(m => m.place === 'panel' && m.available && m.scopes.includes(scope) && modeFitsTest(m.id, certSlug));
  const hint = level => level === 1
    ? t('supercharge.lock1', { count: SUPERCHARGE_LEVEL1_ANSWERS, done: progress.answered })
    : t('supercharge.lock2');
  let locked = 0;
  const groups = [0, 1, 2].map(level => {
    const items = list.filter(m => m.level === level);
    if (!items.length) return '';
    const open = level <= progress.level;
    if (!open) locked += items.length;
    const lis = items.map(m => open
      ? `<li><a href="${modeLaunchUrl(m.id, certSlug, domainSlug)}" class="sc-mode" data-mode="${m.id}">${t(m.label)}</a></li>`
      : `<li class="sc-locked"><span class="sc-mode-name">${t(m.label)}</span> <span class="sc-hint">${hint(level)}</span></li>`).join('');
    return `<h3 class="sc-level">${t(`supercharge.level${level}`)}</h3><ul class="sc-list">${lis}</ul>`;
  }).join('');
  if (!groups) return '';
  return groups + (locked ? `<button type="button" class="sc-unlock">${t('supercharge.unlockAll')}</button>` : '');
}
