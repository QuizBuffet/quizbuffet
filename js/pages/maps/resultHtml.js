// The end of a round: a card with the score, the best on this device, Play again and Back, then
// every question with the answer given and the right one (icons and words), each with the site's
// Report control (question_id maps/<mode>#<shape id>).
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { esc } from '../mentalMath/esc.js';
import { reportQuestionHtml } from '../../components/reportQuestion/reportQuestionHtml.js';
import { placeName } from './placeName.js';

export function resultHtml(ctx) {
  const r = ctx.result;
  const rows = r.qs.map((q, i) => {
    const got = r.got[i], ok = got === q.id;
    const name = placeName(ctx.data, q.id);
    return `<li class="${ok ? 'at-ok' : 'at-no'}">
            <p class="mp-rq">${esc(r.mode === 'name' ? t('mp.revName') : t(r.mode === 'us' ? 'mp.findState' : 'mp.findCountry', { name }))}${r.mode === 'name' ? ` <b>${esc(name)}</b>` : ''}</p>
            <p class="at-yours"><span aria-hidden="true">${ok ? '&#10003;' : '&#10007;'}</span> ${esc(t(ok ? 'mp.revRight' : 'mp.revWrong', { got: placeName(ctx.data, got) }))}</p>
            ${reportQuestionHtml({ _storageKey: `maps--${r.mode}`, id: q.id })}</li>`;
  }).join('');
  return `
      <div class="mm-card-wrap mp-result">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(t(`mp.mode.${r.mode}`))}</span><span>${esc(t('mp.cardKicker'))}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('mp.ofTotal', { total: r.total }))}</span></p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('mp.newBest'))}</p>` : ''}
          <p class="mm-card-best">${esc(t('mp.best', { n: r.best, total: r.total }))}</p>
          <p class="mm-card-site"><b>quizbuffet.com/skills/maps</b></p>
        </div>
        <div class="mm-row"><button type="button" class="mm-btn mm-btn-gold" data-act="start" data-mode="${r.mode}">${esc(t('mp.again'))}</button><button type="button" class="mm-btn" data-act="home">${esc(t('mp.home'))}</button></div>
        <details class="at-rev mp-rev" open>
          <summary>${esc(t('mp.reviewTitle'))}</summary>
          <ol>${rows}</ol>
        </details>
      </div>`;
}
