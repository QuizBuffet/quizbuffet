// "Exam domains" on the cert page: the section heading (#domains-label) and one card per domain
// with its number, exam weight, name, progress bar (real %), question count and a state-driven CTA.
import { getDomainProgress } from '../../storage/getDomainProgress.js';
import { domainCount } from '../../loader/domainCount.js';
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { cpHeadHtml } from './cpHeadHtml.js';

function cardState(prog, attempted) {
  if (prog.completed) return { tone: 'done',  cta: t('cert.cardReview') };
  if (attempted > 0)  return { tone: 'busy',  cta: t('cert.cardResume') };
  return                       { tone: 'new',   cta: t('cert.cardStart')  };
}

export function renderCertDomainList(cert) {
  const el = document.getElementById('domain-list');
  if (!el) return;
  const head = document.getElementById('domains-head');
  // bankWeights: the weights are our bank's share, so the note leaves the exam weight out.
  if (head) head.innerHTML = cpHeadHtml(t('cert.domainsTitle'), 'domains-label', `<p>${t(cert.bankWeights ? 'cert.domainsNoteBank' : 'cert.domainsNote')}</p>`);

  el.innerHTML = cert.domains.map((d, i) => {
    const key = `${cert.slug}--${d.slug}`;
    const prog = getDomainProgress(key);
    const attempted = prog.correct.length + prog.failed.length;
    const { tone, cta } = cardState(prog, attempted);
    const url = `/${cert.slug}/${d.slug}/`;
    const num = (d.number || '').toString().replace(/\.0$/, '') || String(i + 1);

    return `
      <a href="${url}" class="dcard dcard-${tone}" data-domain-key="${key}">
        <div class="dcard-head">
          <span class="dcard-num">${num}</span>
          ${cert.bankWeights ? '' : `<span class="dcard-weight" title="${t('common.weightOfExam', { pct: fmtPct(d.weight) })}">${fmtPct(d.weight)}</span>`}
        </div>
        <div class="dcard-title">${d.name}</div>
        <div class="dcard-progress" aria-hidden="true">
          <div class="dcard-bar"><div class="dcard-bar-fill" data-fill-key="${key}" style="width:0%"></div></div>
        </div>
        <div class="dcard-foot">
          <span class="dcard-meta" data-meta-key="${key}">${prog.completed ? t('cert.cardCompleted') : (attempted ? t('cert.cardCorrectSoFar', { count: prog.correct.length }) : t('cert.cardNotStarted'))}</span>
          <span class="dcard-cta">${cta}</span>
        </div>
      </a>`;
  }).join('');

  // Hydrate per-domain question counts once loaded
  cert.domains.forEach(d => {
    const key = `${cert.slug}--${d.slug}`;
    const prog = getDomainProgress(key);

    domainCount(cert, d.slug).then(total => {
      // A domain with no questions yet is hidden rather than offered as an empty quiz.
      if (!total) { el.querySelector(`[data-domain-key="${key}"]`)?.remove(); fillEmptyGridCells(el); return; }
      const attempted = prog.correct.length + prog.failed.length;
      const fill = el.querySelector(`[data-fill-key="${key}"]`);
      const meta = el.querySelector(`[data-meta-key="${key}"]`);
      if (!fill || !meta) return;

      if (prog.completed) {
        fill.style.width = '100%';
        meta.textContent = t('cert.cardDoneMeta', { total, missed: prog.failed.length });
        return;
      }
      const pct = total ? Math.round((attempted / total) * 100) : 0;
      fill.style.width = `${pct}%`;
      meta.textContent = attempted
        ? t('cert.cardBusyMeta', { attempted, total, correct: prog.correct.length })
        : t('cert.cardNewMeta', { count: total });
    });
  });

  fillEmptyGridCells(el);
  let raf;
  window.addEventListener('resize', () => {
    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => fillEmptyGridCells(el));
  });
}

function fillEmptyGridCells(el) {
  el.querySelectorAll('.dcard-placeholder').forEach(p => p.remove());
  const cards = el.querySelectorAll('.dcard');
  if (!cards.length) return;
  const containerW = el.clientWidth;
  const cardW = cards[0].offsetWidth;
  const gap = parseFloat(getComputedStyle(el).columnGap) || parseFloat(getComputedStyle(el).gap) || 12;
  const cols = Math.max(1, Math.floor((containerW + gap) / (cardW + gap)));
  const extra = (cols - (cards.length % cols)) % cols;
  for (let i = 0; i < extra; i++) {
    const ph = document.createElement('div');
    ph.className = 'dcard-placeholder';
    ph.setAttribute('aria-hidden', 'true');
    el.appendChild(ph);
  }
}
