// On a test's own daily (/<cert>/mix/?mode=daily): a link to /daily/ and a button that adds
// this test to "my tests" (or takes it out), so the daily page opens on it next time.
import { getMyTests } from '../../storage/getMyTests.js';
import { setMyTests } from '../../storage/setMyTests.js';
import { dailyShortName } from './dailyShortName.js';
import { t } from '../../i18n/t.js';

export function renderDailyLinks(el, ctx) {
  if (!el || ctx.page !== 'quiz' || !ctx.cert) return;
  const name = dailyShortName(ctx.cert);
  const draw = () => {
    const mine = getMyTests().includes(ctx.scope);
    el.innerHTML = `<p class="dl-line"><button type="button" class="dl-link-btn" aria-pressed="${mine}">${t(mine ? 'daily.inMine' : 'daily.addMine', { name })}</button></p>
      <p class="dl-line"><a href="/daily/">${t('daily.allLink')}</a></p>`;
    el.querySelector('button').addEventListener('click', () => {
      const list = getMyTests().filter(s => s !== ctx.scope);
      setMyTests(mine ? list : [...list, ctx.scope]);
      draw();
      el.querySelector('button').focus();
    });
  };
  draw();
}
