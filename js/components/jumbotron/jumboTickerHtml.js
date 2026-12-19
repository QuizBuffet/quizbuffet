// The scoreboard strip along the bottom of the home jumbotron: test and question counts (left out
// until they are known), then the fixed claims. The list is drawn twice so the CSS loop is
// seamless; the copy is aria-hidden. initJumbotron.js redraws it once data/counts.json arrives.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';

export function jumboTickerHtml(total, tests) {
  const items = [];
  if (tests) items.push(t('jumbo.tick.tests', { count: tests, n: fmtNum(tests) }));
  if (total) items.push(t('jumbo.tick.questions', { count: total, n: fmtNum(total) }));
  items.push(t('jumbo.tick.free'), t('jumbo.tick.explained'), t('jumbo.tick.offline'));
  const li = items.map(s => `<li>${s}</li>`).join('');
  return `<div class="jb-tick-run"><ul class="jb-tick-list" aria-label="${t('jumbo.ticker')}">${li}</ul><ul class="jb-tick-list" aria-hidden="true">${li}</ul></div>`;
}
