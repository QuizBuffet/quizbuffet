// The top of the sheet. Front page (big): dateline (issue, "<test> edition", the date), the
// masthead and its slogan, then the double rule. Other screens (compact): issue, a small
// masthead and the date on one line, then the double rule. Phones print the short date.
import { dbfIssue } from './dbfIssue.js';
import { dbfDate } from './dbfDate.js';
import { dbfEsc } from './dbfEsc.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { t } from '../../i18n/t.js';

export function dbfHeadHtml(ctx, big) {
  const issue = t('daily.issue', { n: fmtNum(dbfIssue(ctx.day)) });
  const date = `<span class="dbf-wide">${dbfEsc(dbfDate(ctx.day))}</span><span class="dbf-narrow">${dbfEsc(dbfDate(ctx.day, true))}</span>`;
  const edition = t('daily.edition', { name: dbfEsc(ctx.cert ? ctx.cert.name : t('daily.mixName')) });
  if (!big) {
    return `<header class="dbf-head dbf-head-c"><p class="dbf-dateline"><span>${issue}</span><span class="dbf-mast-c">${t('daily.paper')}</span><span>${date}</span></p><div class="dbf-dbl"></div></header>`;
  }
  return `<header class="dbf-head"><p class="dbf-dateline"><span>${issue}</span><span class="dbf-ed">${edition}</span><span>${date}</span></p>
    <p class="dbf-mast">${t('daily.paper')}</p>
    <p class="dbf-slogan">${t('daily.slogan', { count: ctx.qs.length })}</p><div class="dbf-dbl"></div></header>`;
}
