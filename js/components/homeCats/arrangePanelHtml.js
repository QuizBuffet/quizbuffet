import { t } from '../../i18n/t.js';
import { escAttr } from './escAttr.js';

// The "Arrange sections" panel: one select per category (no number, or 1 to N), Save, Reset, Close.
// cats: category names in today's order; order: the stored numbers.
export function arrangePanelHtml(cats, order) {
  const n = cats.length;
  const rows = cats.map((cat, i) => {
    const opts = [`<option value="">${t('homeCats.none')}</option>`];
    for (let k = 1; k <= n; k++) opts.push(`<option value="${k}"${order[cat] === k ? ' selected' : ''}>${k}</option>`);
    return `<div class="hcat-row"><label for="hcat-sel-${i}">${escAttr(cat)}</label><select id="hcat-sel-${i}" data-cat="${escAttr(cat)}">${opts.join('')}</select></div>`;
  }).join('');
  return `<form class="hcat-form" novalidate>
      <fieldset><legend>${t('homeCats.title')}</legend>
        <p class="hcat-help">${t('homeCats.help')}</p>
        <div class="hcat-rows">${rows}</div>
      </fieldset>
      <div class="hcat-actions">
        <button type="submit" class="hcat-save">${t('homeCats.save')}</button>
        <button type="button" class="hcat-reset">${t('homeCats.reset')}</button>
        <button type="button" class="hcat-close">${t('homeCats.close')}</button>
      </div>
    </form>`;
}
