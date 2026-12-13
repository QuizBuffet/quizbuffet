// Renders correct/wrong/remaining stats and progress bar for a domain
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';

export function renderDomainProgress(prog, totalCount) {
  const el = document.getElementById('domain-progress');
  if (!el) return;

  const correct   = prog.correct.length;
  const wrong     = prog.failed.length;
  const attempted = correct + wrong;
  const remaining = totalCount - correct;
  const pct       = totalCount > 0 ? Math.round((correct / totalCount) * 100) : 0;

  if (attempted === 0 && !prog.completed) {
    el.innerHTML = `<p style="color:var(--text-muted);font-size:clamp(15px,3.8vw,17px);margin:8px 0 16px">${t('domain.notStarted', { count: totalCount })}</p>`;
    return;
  }

  const statusText = prog.completed
    ? t('domain.allDone')
    : t('domain.remaining', { count: remaining });

  el.innerHTML = `
    <div class="domain-stat-row">
      <span class="domain-stat-correct">${t('domain.statCorrect', { count: correct })}</span>
      <span class="domain-stat-sep">&middot;</span>
      <span class="domain-stat-wrong">${t('domain.statWrong', { count: wrong })}</span>
      <span class="domain-stat-sep">&middot;</span>
      <span class="domain-stat-total">${t('domain.statTotal', { count: totalCount })}</span>
    </div>
    <div class="progress-bar-track" style="margin:8px 0 6px">
      <div class="progress-bar-fill" style="width:${pct}%"></div>
    </div>
    <p style="font-size:clamp(15px,3.8vw,17px);color:var(--text-muted);margin-bottom:16px">${t('domain.pctCorrect', { pct: fmtPct(pct) })} &middot; ${statusText}</p>`;
}
