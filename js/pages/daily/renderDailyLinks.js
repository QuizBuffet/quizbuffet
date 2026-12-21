// On a test's own daily (/<cert>/mix/?mode=daily), under the front page's call to action: a
// button that adds this test to "my tests" (or takes it out), so /daily/ opens on it next time,
// and a link to /daily/.
import { getMyTests } from '../../storage/getMyTests.js';
import { setMyTests } from '../../storage/setMyTests.js';
import { dailyShortName } from './dailyShortName.js';
import { dbfEsc } from './dbfEsc.js';
import { t } from '../../i18n/t.js';

export function renderDailyLinks(el, ctx) {
  if (!el || ctx.page !== 'quiz' || !ctx.cert) return;
  const name = dbfEsc(dailyShortName(ctx.cert));
  const draw = () => {
    const mine = getMyTests().includes(ctx.scope);
    el.innerHTML = `<button type="button" class="dbf-link" aria-pressed="${mine}">${t(mine ? 'daily.inMine' : 'daily.addMine', { name })}</button>
      <a class="dbf-link" href="/daily/">${t('daily.allLink')}</a>`;
    el.querySelector('button').addEventListener('click', () => {
      const list = getMyTests().filter(s => s !== ctx.scope);
      setMyTests(mine ? list : [...list, ctx.scope]);
      draw();
      el.querySelector('button').focus();
    });
  };
  draw();
}
