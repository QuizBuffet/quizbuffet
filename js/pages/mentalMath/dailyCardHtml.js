// The Daily 10 card: same ten problems for everyone today (UTC date), one try; once done, the
// score, the squares and the share buttons, and when the next one opens.
import { t } from '../../i18n/t.js';
import { esc } from './esc.js';
import { shareRowHtml } from './shareRowHtml.js';
import { dailyShareText } from './dailyShareText.js';

export function dailyCardHtml(s) {
  const d = s.daily;
  const off = s.ready ? '' : ' disabled';
  const head = `<p class="mm-kick">${esc(t('mm.dailyTitle'))} <span>${esc(s.dateText || '')}</span></p>`;
  if (d && d.done) {
    const n = d.res.filter(Boolean).length;
    return `<section class="mm-daily mm-daily-done" aria-label="${esc(t('mm.dailyTitle'))}">${head}
        <p class="mm-dscore"><b>${n}</b> ${esc(t('mm.dailyOf', { n: 10 }))}</p>
        <p class="mm-squares" aria-label="${esc(t('mm.squaresAria', { right: n, total: d.res.length }))}">${d.res.map(r => `<span class="${r ? 'mm-sq-r' : 'mm-sq-w'}"></span>`).join('')}</p>
        ${shareRowHtml(dailyShareText(d.res), 'daily')}
        <p class="mm-sub">${esc(t('mm.dailyNext', { time: s.untilEt || '' }))}</p>
      </section>`;
  }
  const started = d && d.res && d.res.length;
  return `<section class="mm-daily" aria-label="${esc(t('mm.dailyTitle'))}">${head}
        <p class="mm-dlead">${esc(t('mm.dailyLead'))}</p>
        <button type="button" class="mm-btn mm-btn-gold" data-act="daily"${off}>${esc(t(started ? 'mm.dailyCont' : 'mm.dailyPlay'))}</button>
      </section>`;
}
