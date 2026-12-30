// The start view: one big Start (a round of 10 in the mode and region picked below it), the two
// modes, the regions as steps with this browser's best in each, and the play count. The build
// draws it too, with every button disabled until initFlags.js runs.
import { t } from '../../i18n/t.js';
import { fmtNum } from '../../i18n/fmtNum.js';
import { FQ } from '../../data/flags.js';
import { esc } from '../mentalMath/esc.js';
import { poolFor } from './poolFor.js';

export function homeHtml(store, ready, sel = { mode: 'name', region: 'all' }) {
  const dis = ready ? '' : ' disabled';
  const modes = FQ.MODES.map(m => `<button type="button" class="fq-opt" data-mode="${m}" aria-pressed="${m === sel.mode}"${dis}><b>${esc(t(`fq.mode.${m}`))}</b><span>${esc(t(`fq.mode.${m}.sub`))}</span></button>`).join('');
  const regions = FQ.REGIONS.map((r, i) => {
    const best = store.best[`${sel.mode}-${r}`];
    const step = i ? `${esc(t('fq.step', { n: i }))} · ` : '';
    return `<button type="button" class="fq-opt fq-reg" data-region="${r}" aria-pressed="${r === sel.region}"${dis}><b>${esc(t(`fq.region.${r}`))}</b><span>${step}${esc(t('fq.flagsN', { count: poolFor(r).length }))}${best != null ? ` · ${esc(t('fq.bestShort', { n: best, total: FQ.ROUND }))}` : ''}</span></button>`;
  }).join('');
  return `
      <div class="mm-big fq-start"><button type="button" class="mm-bigbtn mm-go" data-act="start"${dis}><span class="mm-bigt">${esc(t('fq.start'))}</span><span class="mm-bigs">${esc(t('fq.startSub', { n: FQ.ROUND, mode: t(`fq.mode.${sel.mode}`), region: t(`fq.region.${sel.region}`) }))}</span></button></div>
      <h2 class="fq-h">${esc(t('fq.modeTitle'))}</h2>
      <div class="fq-opts fq-modes">${modes}</div>
      <h2 class="fq-h">${esc(t('fq.regionTitle'))}</h2>
      <div class="fq-opts fq-regs">${regions}</div>
      ${store.plays ? `<p class="fq-plays">${esc(t('fq.plays', { count: store.plays, n: fmtNum(store.plays) }))}</p>` : ''}`;
}
