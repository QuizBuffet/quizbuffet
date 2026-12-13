import { loadSalaries, getSalaryEntry, formatFullUSD, collarLabel } from '../../data/salaries/loadSalaries.js';
import { t } from '../../i18n/t.js';
import { fmtDate } from '../../i18n/fmtDate.js';

export async function renderSalaryPanel(mountId, slug) {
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

  el.innerHTML = `
    <div class="salary-panel">
      <div class="salary-row">
        <div class="salary-fig">
          <div class="salary-mid">${formatFullUSD(mid)}</div>
          <div class="salary-mid-label">${t('salary.median')}</div>
        </div>
        <div class="salary-range">
          <div class="salary-range-label">${t('salary.range')}</div>
          <div class="salary-range-vals">${t('salary.rangeVals', { low: formatFullUSD(low), high: formatFullUSD(high) })}</div>
        </div>
        <div class="salary-collar">
          <span class="salary-collar-icon">${collar.icon}</span>
          <span class="salary-collar-label">${collarText}</span>
        </div>
      </div>
      <div class="salary-meta">
        ${sources ? `<span>${t('salary.sources', { sources })}</span>` : ''}
        ${updated ? `<span>${t('salary.updated', { date: updated })}</span>` : ''}
        <span class="salary-meta-note">${t('salary.note')}</span>
      </div>
    </div>`;
}
