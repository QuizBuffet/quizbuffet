// The stat cards of a result screen: Speed and Accuracy for every kind of run; a book page
// adds Wrong keys and a chip on each card comparing it with before (the best page speed, the
// book's average accuracy, the page before).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { fmtPct } from '../../i18n/fmtPct.js';
import { statCardHtml } from './statCardHtml.js';

function speedChip(d, top) {
  if (!d.prevTop) return [t('typ.chipFirst'), false];
  if (d.wpm > d.prevTop) return [t('typ.chipBest', { n: fmtNum(d.prevTop) }), true];
  return [t('typ.chipTop', { n: fmtNum(top) }), false];
}

function accChip(d) {
  if (d.avgAcc === null) return '';
  const key = d.acc > d.avgAcc ? 'typ.chipAccUp' : d.acc < d.avgAcc ? 'typ.chipAccDown' : 'typ.chipAccSame';
  return t(key, { acc: fmtPct(d.avgAcc) });
}

function errChip(d) {
  if (d.prevErr === null) return '';
  return t(d.errors < d.prevErr ? 'typ.chipErrLess' : d.errors > d.prevErr ? 'typ.chipErrMore' : 'typ.chipErrSame');
}

export function doneStatsHtml(d, store) {
  const page = d.kind === 'page';
  const [chip, up] = page ? speedChip(d, store.top || 0) : ['', false];
  const cards = [
    statCardHtml({ label: t('typ.stSpeed'), value: fmtNum(d.wpm), unit: t('typ.stWpm', { count: d.wpm }), chip, up }),
    statCardHtml({ label: t('typ.stAcc'), value: fmtPct(d.acc), unit: t('typ.stFirstTry'), chip: page ? accChip(d) : '', up: page && d.avgAcc !== null && d.acc > d.avgAcc }),
  ];
  if (page) cards.push(statCardHtml({ label: t('typ.stErr'), value: fmtNum(d.errors), unit: t('typ.stOnPage'), chip: errChip(d), up: d.prevErr !== null && d.errors < d.prevErr }));
  return `<div class="typ-sts typ-sts${cards.length}">${cards.join('')}</div>`;
}
