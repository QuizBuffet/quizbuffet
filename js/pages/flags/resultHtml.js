// The end of a round: the score of 10, a new best, the best in this mode and region, Play again,
// the next region step, and every flag of the round with its name and the player's answer.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { FQ } from '../../data/flags.js';
import { esc } from '../mentalMath/esc.js';
import { flagName } from './flagName.js';
import { flagImgHtml } from './flagImgHtml.js';

export function resultHtml(r, lang = 'en') {
  const next = FQ.REGIONS[FQ.REGIONS.indexOf(r.region) + 1];
  const rows = r.items.map((x, i) => `<li class="${r.got[i] ? 'at-ok' : 'at-no'}">${flagImgHtml(x.c, '', 'fq-rimg')}<span><b>${esc(flagName(x.c, lang))}</b><span class="at-yours">${esc(r.got[i] ? t('fq.revRight') : t('fq.revWrong', { pick: flagName(r.picks[i], lang) }))}</span></span></li>`).join('');
  return `
      <div class="mm-card-wrap">
        <div class="mm-card">
          <p class="mm-card-top"><span>${esc(t(`fq.mode.${r.mode}`))}</span><span>${esc(t(`fq.region.${r.region}`))}</span></p>
          <p class="mm-card-n"><b>${fmtNum(r.right)}</b><span>${esc(t('fq.ofTotal', { total: r.items.length }))}</span></p>
          ${r.newBest ? `<p class="mm-flag">${esc(t('fq.newBest'))}</p>` : ''}
          <p class="mm-card-best">${esc(t('fq.best', { n: r.best, total: FQ.ROUND }))}</p>
          <p class="mm-card-site"><b>quizbuffet.com/skills/flags</b></p>
        </div>
        <div class="mm-row">
          <button type="button" class="mm-btn mm-btn-gold" data-act="again">${esc(t('fq.again'))}</button>
          ${next ? `<button type="button" class="mm-btn" data-act="step" data-region="${next}">${esc(t('fq.nextStep', { region: t(`fq.region.${next}`) }))}</button>` : ''}
          <button type="button" class="mm-btn" data-act="home">${esc(t('fq.home'))}</button>
        </div>
        <h2 class="mm-h fq-revh">${esc(t('fq.reviewTitle'))}</h2>
        <ol class="fq-rev">${rows}</ol>
      </div>`;
}
