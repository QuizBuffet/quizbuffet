// One document listener (installed once) for every "Report this question" control: the toggle
// opens or closes the reason pick, Cancel closes it, a reason sends the report.
import { injectReportCss } from './injectReportCss.js';
import { sendReport } from './sendReport.js';

let bound = false;

function setOpen(box, open) {
  const toggle = box.querySelector('.rq-toggle');
  const panel = box.querySelector('.rq-panel');
  if (!toggle || !panel) return;
  toggle.setAttribute('aria-expanded', String(open));
  panel.hidden = !open;
  (open ? panel.querySelector('.rq-reason') : toggle)?.focus();
}

export function bindReportClicks() {
  if (bound) return;
  bound = true;
  injectReportCss();
  document.addEventListener('click', e => {
    const btn = e.target.closest?.('.rq button');
    if (!btn) return;
    const box = btn.closest('.rq');
    if (btn.classList.contains('rq-toggle')) setOpen(box, btn.getAttribute('aria-expanded') !== 'true');
    else if (btn.classList.contains('rq-cancel')) setOpen(box, false);
    else if (btn.dataset.rqReason) sendReport(box, btn.dataset.rqReason);
  });
  document.addEventListener('keydown', e => {
    if (e.key !== 'Escape') return;
    const box = e.target.closest?.('.rq');
    if (box && !box.querySelector('.rq-panel')?.hidden) { e.preventDefault(); e.stopPropagation(); setOpen(box, false); }
  }, true);
}
