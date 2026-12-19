// The ready meter: "About 72%", a bar with the ready line, the verdict, the weakest topic (or the
// next topic to try) with its one-tap drill, and the honest note.
import { t } from '../../i18n/t.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { PM } from '../../data/progressMap.js';
import { pmEsc } from './pmEsc.js';

export function pmMeterHtml(cert, m) {
  const pct = fmtPct(m.ready);
  const tone = m.verdict === 'early' ? 'early' : m.verdict === 'ready' ? 'strong' : m.verdict === 'close' ? 'shaky' : 'weak';
  const verdict = m.verdict === 'early'
    ? t('pm.early', { count: m.toGo, min: PM.MIN }) : t(`pm.${m.verdict}`);
  const focus = m.weakest || m.next;
  const focusLine = m.weakest
    ? t('pm.weakest', { name: pmEsc(m.weakest.d.name), pct: fmtPct(m.weakest.pct) })
    : m.next ? t('pm.next', { name: pmEsc(m.next.d.name) }) : '';
  return `<div class="pm-meter pm-${tone}">
    <p class="pm-big">${t('pm.about', { pct })}</p>
    <div class="pm-bar" role="meter" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${m.ready}"
      aria-valuetext="${t('pm.about', { pct })}" aria-label="${t('pm.title')}">
      <span class="pm-fill" style="width:${m.ready}%"></span>
      <span class="pm-mark" style="left:${PM.READY}%" aria-hidden="true"></span>
    </div>
    <p class="pm-scale" aria-hidden="true"><span style="left:${PM.READY}%">${t('pm.readyLine', { pct: fmtPct(PM.READY) })}</span></p>
    <p class="pm-verdict">${verdict}</p>
    ${focus ? `<p class="pm-focus">${focusLine}</p>
    <a class="pm-fix" href="/${cert.slug}/${focus.d.slug}/quiz/" data-pm-drill="${focus.d.slug}">${t(m.weakest ? 'pm.fix' : 'pm.start')}</a>` : ''}
    <p class="pm-note">${t(m.weighted ? 'pm.noteWeighted' : 'pm.noteEven')}</p>
  </div>`;
}
