// The test chips on /daily/: the Daily Mix and each of "my tests" (tap one to play its daily),
// and a picker to choose my tests from every live test (remembered in qb_daily_tests, changeable
// anytime). The row redraws when a daily is finished, to show its score.
import { certifications } from '../../data/certifications/index.js';
import { getMyTests } from '../../storage/getMyTests.js';
import { setMyTests } from '../../storage/setMyTests.js';
import { dailyChipHtml } from './dailyChipHtml.js';
import { dailyShortName } from './dailyShortName.js';
import { t } from '../../i18n/t.js';

export function renderDailyChips(el, current, onPick) {
  const bySlug = new Map(certifications.map(c => [c.slug, c]));
  const all = [...certifications].sort((a, b) => a.name.localeCompare(b.name));
  el.innerHTML = `<div class="dl-chips" id="dl-row" role="group" aria-label="${t('daily.myTests')}"></div>
    <button type="button" class="dl-link-btn" id="dl-edit" aria-expanded="false" aria-controls="dl-picker"></button>
    <div class="dl-picker" id="dl-picker" hidden>
      <p class="dl-line">${t('daily.pickHint')}</p>
      <label class="dl-find">${t('daily.find')} <input type="search" id="dl-find" autocomplete="off"></label>
      <div class="dl-chips" role="group" aria-label="${t('daily.allTests')}">${all.map(c =>
        `<button type="button" class="dl-chip" data-slug="${c.slug}" title="${c.name}" aria-pressed="false"${(c.lang || 'en') !== 'en' ? ` lang="${c.lang}"` : ''}>${dailyShortName(c)}</button>`).join('')}</div>
      <button type="button" class="dl-btn" id="dl-done">${t('daily.done')}</button>
    </div>`;
  const row = el.querySelector('#dl-row');
  const edit = el.querySelector('#dl-edit');
  const picker = el.querySelector('#dl-picker');

  const drawRow = () => {
    const mine = getMyTests().map(s => bySlug.get(s)).filter(Boolean);
    row.innerHTML = dailyChipHtml('mix', t('daily.mixName'), current)
      + mine.map(c => dailyChipHtml(c.slug, dailyShortName(c), current, c.lang || 'en')).join('');
    edit.textContent = t(mine.length ? 'daily.changeTests' : 'daily.pickTests');
    picker.querySelectorAll('[data-slug]').forEach(b => b.setAttribute('aria-pressed', String(mine.some(c => c.slug === b.dataset.slug))));
  };
  const setOpen = open => { picker.hidden = !open; edit.setAttribute('aria-expanded', String(open)); };

  row.addEventListener('click', e => {
    const b = e.target.closest('button[data-scope]');
    if (!b || b.dataset.scope === current) return;
    current = b.dataset.scope;
    drawRow();
    onPick(current);
  });
  edit.addEventListener('click', () => setOpen(picker.hidden));
  el.querySelector('#dl-done').addEventListener('click', () => { setOpen(false); edit.focus(); });
  el.querySelector('#dl-find').addEventListener('input', e => {
    const q = e.target.value.trim().toLowerCase();
    picker.querySelectorAll('[data-slug]').forEach(b => {
      const c = bySlug.get(b.dataset.slug);
      b.hidden = !!q && !`${c.name} ${c.code} ${c.slug}`.toLowerCase().includes(q);
    });
  });
  picker.addEventListener('click', e => {
    const b = e.target.closest('button[data-slug]');
    if (!b) return;
    const list = getMyTests().filter(s => s !== b.dataset.slug);
    setMyTests(b.getAttribute('aria-pressed') === 'true' ? list : [...list, b.dataset.slug]);
    drawRow();
  });
  document.addEventListener('qb-daily-done', drawRow);
  drawRow();
}
