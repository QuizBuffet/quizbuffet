// The practice pace check (owner plan #11): after 10 timed answers in this tab's session of a
// quiz, one gentle line comparing the average time per question with the real exam's pace (the
// cert's `pace`, seconds per question, derived at build time by scripts/lib/examPace.mjs).
// Nothing when the cert has no pace or the visitor chose Hide (localStorage qb_pace_off).
import { certifications } from '../../data/certifications/index.js';
import { splitStorageKey } from '../../analytics/splitStorageKey.js';
import { fmtDuration } from './fmtDuration.js';
import { t } from '../../i18n/t.js';

export function paceLineHtml(sessionKey) {
  try {
    if (localStorage.getItem('qb_pace_off')) return '';
    const pace = certifications.find(c => c.slug === splitStorageKey(sessionKey).cert)?.pace;
    const [n, s] = JSON.parse(sessionStorage.getItem(`qbs_${sessionKey}_pace`) || '[0,0]');
    if (!pace || n < 10) return '';
    const avg = s / n;
    const vars = { avg: fmtDuration(avg), pace: fmtDuration(pace >= 60 ? Math.round(pace / 5) * 5 : pace) };
    const text = t(avg <= pace ? 'pace.ok' : 'pace.slow', vars);
    return `<p class="practice-note" id="pace-line"><span>${text}</span> <button type="button" class="practice-note-hide" data-hide="pace" aria-label="${t('pace.hideAria')}">${t('pace.hide')}</button></p>`;
  } catch (_) { return ''; }
}
