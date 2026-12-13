import { getSessionHistory } from '../../storage/getSessionHistory.js';
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { fmtDate } from '../../i18n/fmtDate.js';

function fmt(ts) {
  return fmtDate(new Date(ts), 'short');
}

export function renderSessionHistory(storageKey) {
  const el = document.getElementById('session-history');
  if (!el) return;

  const hist = getSessionHistory(storageKey);
  if (!hist.length) { el.innerHTML = ''; return; }

  const rows = hist.slice().reverse().map(({ ts, pass, total }) => {
    const pct = total ? Math.round((pass / total) * 100) : 0;
    return `<div class="sh-row">
      <span class="sh-date">${fmt(ts)}</span>
      <span class="sh-score">${pass}/${total}</span>
      <span class="sh-bar-wrap"><span class="sh-bar" style="width:${pct}%"></span></span>
      <span class="sh-pct">${fmtPct(pct)}</span>
    </div>`;
  }).join('');

  el.innerHTML = `<h3 class="sh-title">${t('domain.historyTitle')}</h3>${rows}`;
}
