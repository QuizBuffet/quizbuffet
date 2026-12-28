// The score line of the hub's warm-up: the big number right so far, then "right so far ·
// question n of 5" (after the last question, "of 5 right").
import { t } from '../../i18n/t.js';
import { esc } from '../class/esc.js';

export function warmScoreHtml({ qs, i, right }) {
  const text = i >= qs.length
    ? t('os.warmScoreDone', { total: qs.length })
    : t('os.warmScore', { n: i + 1, total: qs.length });
  return `<b>${right}</b><span>${esc(text)}</span>`;
}
