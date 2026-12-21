// Salary block on the cert page (#salary-panel): "What <code> jobs pay", the US median, the
// typical range as a bar with the median marked, and the sources line. Drawn only when
// data/salaries.json has an entry for the test.
import { loadSalaries, getSalaryEntry, formatFullUSD, collarLabel } from '../../data/salaries/loadSalaries.js';
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';

export async function renderSalaryPanel(mountId, slug, code = '') {
  const el = document.getElementById(mountId);
  if (!el) return;
  const salaries = await loadSalaries();
  const entry = getSalaryEntry(salaries, slug);
  if (!entry) { el.innerHTML = ''; return; }

  const { low, mid, high } = entry.salary;
  const collar = collarLabel(entry.collar);
  const collarKey = `collar.${entry.collar}`;
  const collarText = t(collarKey) === collarKey ? collar.label : t(collarKey);
  const sources = (entry.sources || []).join(', ');
  const updated = entry.lastUpdated ? fmtDate(new Date(entry.lastUpdated), 'monthYear') : '';
  const pos = high > low ? Math.min(100, Math.max(0, Math.round(((mid - low) / (high - low)) * 100))) : 50;

  el.innerHTML = `
    <section class="salary-panel" aria-labelledby="salary-kicker">
      <div class="salary-fig">
        <h2 class="salary-kicker" id="salary-kicker">${t('salary.kicker', { code })}</h2>
        <div class="salary-mid-row"><span class="salary-mid">${formatFullUSD(mid)}</span> <span class="salary-mid-label">${t('salary.usMedian')}</span></div>
      </div>
      <div class="salary-range">
        <div class="salary-bar" aria-hidden="true"><span class="salary-bar-fill" style="width:${pos}%"></span></div>
        <div class="salary-range-vals"><span>${formatFullUSD(low)}</span><span class="salary-range-label">${t('salary.typicalRange')}</span><span>${formatFullUSD(high)}</span></div>
      </div>
      <div class="salary-meta">
        ${sources ? `<span>${t('salary.sources', { sources })}</span>` : ''}
        ${updated ? `<span>${t('salary.updated', { date: updated })}</span>` : ''}
        <span>${t('salary.note')}</span>
        <span class="salary-collar">${collarText}</span>
      </div>
    </section>`;
}
